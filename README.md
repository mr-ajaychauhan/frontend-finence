# Personal Finance Tracker

A comprehensive full-stack personal finance tracker application built with React, Node.js, PostgreSQL, and Redis.

## Features

- **User Authentication**: JWT-based authentication with role-based access control
- **Transaction Management**: Create, read, update, and delete financial transactions
- **Analytics Dashboard**: Interactive charts and financial insights
- **User Management**: Admin panel for managing users and roles
- **Performance Optimizations**: Redis caching, pagination, and lazy loading
- **Security**: Rate limiting, input validation, and protection against common attacks

## Tech Stack

### Frontend
- React 18+ with TypeScript
- React Router for navigation
- Tailwind CSS for styling
- Recharts for data visualization
- React Hook Form for form handling
- Axios for API calls

### Backend
- Node.js with Express.js
- PostgreSQL with Prisma ORM
- Redis for caching
- JWT for authentication
- Joi for validation
- bcryptjs for password hashing

## User Roles

1. **Admin**: Full access to all features including user management
2. **User**: Can manage their own transactions and view analytics
3. **read_only**: Can only view their own data, no editing capabilities

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL
- Redis

### Installation

1. Install dependencies:
```bash
npm run setup
```

2. Set up your environment variables in `backend/.env`:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/finance_tracker"
REDIS_URL="redis://localhost:6379"
JWT_SECRET="your-super-secret-jwt-key"
NODE_ENV="development"
PORT=5000
```

3. Set up the database:
```bash
cd backend
npm run db:generate
npm run db:push
npm run db:seed
```

4. Start the development servers:
```bash
npm run dev
```

The frontend will be available at http://localhost:3000 and the backend at http://localhost:5320.

## Demo Accounts

- **Admin**: admin@demo.com / password123
- **User**: user@demo.com / password123
- **read_only**: readonly@demo.com / password123

## API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Transaction Endpoints
- `GET /api/transactions` - Get paginated transactions
- `POST /api/transactions` - Create new transaction (admin/user only)
- `PUT /api/transactions/:id` - Update transaction (admin/user only)
- `DELETE /api/transactions/:id` - Delete transaction (admin/user only)
- `GET /api/transactions/categories` - Get available categories

### Analytics Endpoints
- `GET /api/analytics/dashboard` - Get dashboard data
- `GET /api/analytics/trends/:year` - Get monthly trends for specific year
- `GET /api/analytics/categories/:period` - Get category breakdown

### User Management Endpoints (Admin Only)
- `GET /api/users` - Get all users
- `PUT /api/users/:id/role` - Update user role
- `DELETE /api/users/:id` - Delete user

## Security Features

- Rate limiting on API endpoints
- Input validation and sanitization
- JWT token authentication
- Role-based access control
- Protection against XSS and SQL injection
- Secure password hashing

## Performance Features

- Redis caching for frequently accessed data
- Pagination for large datasets
- Lazy loading for React components
- Optimized database queries with Prisma
- Virtual scrolling for large lists

## Project Structure

```
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── contexts/       # React contexts
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   └── types/         # TypeScript types
├── backend/
│   ├── src/
│   │   ├── config/        # Configuration files
│   │   ├── middleware/    # Express middleware
│   │   ├── routes/        # API routes
│   │   ├── scripts/       # Utility scripts
│   │   └── types/         # TypeScript types
│   └── prisma/           # Database schema and migrations
```

## License

MIT License