import axios from "axios";

const API_BASE_URL = "https://finance-bk.onrender.com/api";

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: async (email: string, password: string) => {
    const response = await api.post("/auth/login", { email, password });
    return response.data;
  },

  register: async (name: string, email: string, password: string) => {
    const response = await api.post("/auth/register", {
      name,
      email,
      password,
    });
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get("/auth/profile");
    return response.data;
  },
};

export const transactionAPI = {
  getTransactions: async (page = 1, limit = 10, search = "", category = "") => {
    const response = await api.get("/transactions", {
      params: { page, limit, search, category },
    });
    return response.data;
  },

  createTransaction: async (transaction: any) => {
    const response = await api.post("/transactions", transaction);
    return response.data;
  },

  updateTransaction: async (id: string, transaction: any) => {
    const response = await api.put(`/transactions/${id}`, transaction);
    return response.data;
  },

  deleteTransaction: async (id: string) => {
    await api.delete(`/transactions/${id}`);
  },

  getCategories: async () => {
    const response = await api.get("/transactions/categories");
    return response.data;
  },
};

export const analyticsAPI = {
  getDashboardData: async () => {
    const response = await api.get("/analytics/dashboard");
    return response.data;
  },

  getMonthlyTrends: async (year: number) => {
    const response = await api.get(`/analytics/trends/${year}`);
    return response.data;
  },

  getCategoryBreakdown: async (period: string) => {
    const response = await api.get(`/analytics/categories/${period}`);
    return response.data;
  },
};

export const userAPI = {
  getUsers: async () => {
    const response = await api.get("/users");
    return response.data;
  },

  updateUserRole: async (userId: string, role: string) => {
    const response = await api.put(`/users/${userId}/role`, { role });
    return response.data;
  },

  deleteUser: async (userId: string) => {
    await api.delete(`/users/${userId}`);
  },
};

export default api;
