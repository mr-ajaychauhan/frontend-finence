import React, { useState, useEffect, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { Calendar, TrendingUp, PieChart as PieChartIcon } from 'lucide-react';
import Card from '../components/ui/Card';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { analyticsAPI } from '../services/api';

interface AnalyticsData {
  monthlyTrends: Array<{
    month: string;
    income: number;
    expenses: number;
    net: number;
  }>;
  categoryBreakdown: Array<{
    name: string;
    value: number;
    color: string;
  }>;
  yearlyComparison: Array<{
    year: string;
    income: number;
    expenses: number;
  }>;
}

const Analytics: React.FC = () => {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  const years = useMemo(() => {
    const currentYear = new Date().getFullYear();
    return Array.from({ length: 5 }, (_, i) => currentYear - i);
  }, []);

  useEffect(() => {
    const fetchAnalyticsData = async () => {
      setLoading(true);
      try {
        const [trendsData, categoryData] = await Promise.all([
          analyticsAPI.getMonthlyTrends(selectedYear),
          analyticsAPI.getCategoryBreakdown(selectedPeriod),
        ]);

        setData({
          monthlyTrends: trendsData,
          categoryBreakdown: categoryData,
          yearlyComparison: [], // Could be expanded
        });
      } catch (error) {
        console.error('Failed to fetch analytics data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalyticsData();
  }, [selectedYear, selectedPeriod]);

  const summaryStats = useMemo(() => {
    if (!data?.monthlyTrends) return null;

    const totalIncome = data.monthlyTrends.reduce((sum, month) => sum + month.income, 0);
    const totalExpenses = data.monthlyTrends.reduce((sum, month) => sum + month.expenses, 0);
    const avgMonthlyIncome = totalIncome / data.monthlyTrends.length;
    const avgMonthlyExpenses = totalExpenses / data.monthlyTrends.length;

    return {
      totalIncome,
      totalExpenses,
      netIncome: totalIncome - totalExpenses,
      avgMonthlyIncome,
      avgMonthlyExpenses,
      savingsRate: totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0,
    };
  }, [data]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Failed to load analytics data</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <PieChartIcon className="h-6 w-6 text-primary-600" />
          <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            className="input"
          >
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
          
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="input"
          >
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
        </div>
      </div>

      {/* Summary Stats */}
      {summaryStats && (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <Card className="text-center">
            <h3 className="text-sm font-medium text-gray-600">Total Income</h3>
            <p className="text-2xl font-bold text-success-600">
              {summaryStats.totalIncome.toLocaleString()}
            </p>
          </Card>
          
          <Card className="text-center">
            <h3 className="text-sm font-medium text-gray-600">Total Expenses</h3>
            <p className="text-2xl font-bold text-error-600">
              {summaryStats.totalExpenses.toLocaleString()}
            </p>
          </Card>
          
          <Card className="text-center">
            <h3 className="text-sm font-medium text-gray-600">Net Income</h3>
            <p className={`text-2xl font-bold ${
              summaryStats.netIncome >= 0 ? 'text-success-600' : 'text-error-600'
            }`}>
              {summaryStats.netIncome.toLocaleString()}
            </p>
          </Card>
          
          <Card className="text-center">
            <h3 className="text-sm font-medium text-gray-600">Avg Monthly Income</h3>
            <p className="text-2xl font-bold text-primary-600">
              {summaryStats.avgMonthlyIncome.toLocaleString()}
            </p>
          </Card>
          
          <Card className="text-center">
            <h3 className="text-sm font-medium text-gray-600">Avg Monthly Expenses</h3>
            <p className="text-2xl font-bold text-warning-600">
              {summaryStats.avgMonthlyExpenses.toLocaleString()}
            </p>
          </Card>
          
          <Card className="text-center">
            <h3 className="text-sm font-medium text-gray-600">Savings Rate</h3>
            <p className={`text-2xl font-bold ${
              summaryStats.savingsRate >= 20 ? 'text-success-600' : 
              summaryStats.savingsRate >= 10 ? 'text-warning-600' : 'text-error-600'
            }`}>
              {summaryStats.savingsRate.toFixed(1)}%
            </p>
          </Card>
        </div>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trends */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Monthly Income vs Expenses ({selectedYear})
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data.monthlyTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`${value}`, '']} />
              <Line 
                type="monotone" 
                dataKey="income" 
                stroke="#10b981" 
                strokeWidth={3}
                name="Income"
              />
              <Line 
                type="monotone" 
                dataKey="expenses" 
                stroke="#ef4444" 
                strokeWidth={3}
                name="Expenses"
              />
              <Line 
                type="monotone" 
                dataKey="net" 
                stroke="#3b82f6" 
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Net"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Category Breakdown */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Expense Categories ({selectedPeriod})
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data.categoryBreakdown}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {data.categoryBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value}`, 'Amount']} />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Monthly Bar Chart */}
        <Card className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Monthly Comparison ({selectedYear})
          </h3>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={data.monthlyTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`${value}`, '']} />
              <Bar dataKey="income" fill="#10b981" name="Income" />
              <Bar dataKey="expenses" fill="#ef4444" name="Expenses" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;