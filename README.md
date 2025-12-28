# Staff Management System - Frontend

A comprehensive staff management system built with Next.js 15, TypeScript, Redux Toolkit, and Material-UI. This application provides a complete solution for managing employees, clients, projects, tasks, meetings, ratings, and attendance with a robust authentication system.

## 🚀 Features

### Core Functionality
- **Employee Management**: Full CRUD operations for employee records
- **Client Management**: Manage client information and classifications
- **Project Management**: Track projects with status, deadlines, and progress
- **Task Management**: Assign and monitor tasks within projects
- **Meeting Scheduling**: Schedule and manage team meetings
- **Performance Ratings**: Track employee performance ratings
- **Attendance Tracking**: Monitor employee attendance and work hours
- **Notifications**: Real-time notification system

### Authentication & Security
- JWT-based authentication with access and refresh tokens
- Secure httpOnly cookies for refresh tokens
- Automatic token refresh mechanism
- Protected routes and API endpoints
- Role-based access control ready

### Technical Features
- Server-side rendering with Next.js 15
- Type-safe API calls with TypeScript
- Redux Toolkit Query for efficient data fetching and caching
- Automatic cache invalidation
- Pagination and filtering support
- Responsive Material-UI components
- Form validation with React Hook Form and Yup

## 📋 Prerequisites

- Node.js 18+ and npm
- Backend API server running (see Backend Setup section)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd staff-system-front
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   
   Create a `.env.local` file in the root directory:
   ```env
   BACKEND_URL=http://localhost:8000/api
   NODE_ENV=development
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
staff-system-front/
├── app/                          # Next.js app directory
│   ├── api/                      # API route handlers
│   │   ├── auth/                 # Authentication endpoints
│   │   ├── employees/            # Employee endpoints
│   │   ├── clients/              # Client endpoints
│   │   ├── projects/             # Project endpoints
│   │   ├── tasks/                # Task endpoints
│   │   ├── meetings/             # Meeting endpoints
│   │   ├── ratings/              # Rating endpoints
│   │   ├── attendance/           # Attendance endpoints
│   │   └── notifications/        # Notification endpoints
│   ├── (auth)/                   # Authentication pages
│   ├── employees/                # Employee pages
│   ├── clients/                  # Client pages
│   ├── projects/                 # Project pages
│   └── ...                       # Other feature pages
├── components/                   # Reusable React components
├── contexts/                     # React contexts
│   ├── AuthContext.tsx           # Authentication context
│   └── AuthProvider.tsx          # Authentication provider
├── hooks/                        # Custom React hooks
│   └── useAuth.ts                # Authentication hook
├── interfaces/                   # TypeScript interfaces
│   ├── request/                  # Request type definitions
│   ├── response/                 # Response type definitions
│   ├── Employee.tsx              # Employee interface
│   ├── Client.tsx                # Client interface
│   ├── Project.tsx               # Project interface
│   └── ...                       # Other interfaces
├── redux/                        # Redux store configuration
│   ├── services/                 # RTK Query services
│   │   ├── authApi.ts            # Auth API service
│   │   ├── backApi.ts            # Base API configuration
│   │   └── endPoints/            # Entity-specific endpoints
│   ├── slices/                   # Redux slices
│   │   └── authSlice.ts          # Authentication slice
│   ├── middleware/               # Redux middleware
│   ├── hooks.ts                  # Typed Redux hooks
│   ├── rootReducer.ts            # Root reducer
│   └── store.ts                  # Redux store
├── utils/                        # Utility functions
│   ├── apiHelpers.ts             # API helper functions
│   ├── types.ts                  # Common type definitions
│   └── router.helper.ts          # Routing utilities
├── public/                       # Static assets
├── .env.local                    # Environment variables (create this)
├── next.config.ts                # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Project dependencies

```

## 🔐 Authentication Flow

### Login Process
1. User submits credentials via login form
2. Frontend calls `/api/auth/login` endpoint
3. Backend validates credentials and returns access + refresh tokens
4. Access token stored in Redux state
5. Refresh token stored in httpOnly cookie
6. User redirected to dashboard

### Token Refresh
1. Access token expires (typically after 15 minutes)
2. API request fails with 401 status
3. Automatic refresh triggered via `/api/auth/refresh`
4. New access token obtained using refresh token cookie
5. Original request retried with new token

### Logout Process
1. User initiates logout
2. Frontend calls `/api/auth/logout` endpoint
3. Backend invalidates refresh token
4. Frontend clears Redux state and cookies
5. User redirected to login page

## 🌐 API Integration

### Using Redux RTK Query Hooks

```typescript
import { useGetEmployeesQuery, useCreateEmployeeMutation } from '@/redux/services/endPoints/employeeEndPoints';

function EmployeeList() {
  // Fetch employees with pagination
  const { data, isLoading, error } = useGetEmployeesQuery({
    page: 1,
    limit: 10,
    search: 'john',
  });

  // Create employee mutation
  const [createEmployee, { isLoading: isCreating }] = useCreateEmployeeMutation();

  const handleCreate = async (employeeData) => {
    try {
      await createEmployee(employeeData).unwrap();
      // Success handling
    } catch (error) {
      // Error handling
    }
  };

  return (
    // Component JSX
  );
}
```

### Using Authentication Context

```typescript
import { useAuth } from '@/hooks/useAuth';

function ProfileComponent() {
  const { user, isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return <div>Please log in</div>;
  }

  return (
    <div>
      <h1>Welcome, {user?.firstname}</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

## 📚 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors

## 🔧 Backend Setup

The frontend requires a backend API server. Ensure your backend implements the following endpoints:

### Authentication Endpoints
- `POST /login` - User login
- `POST /refresh-token` - Refresh access token
- `POST /logout` - User logout
- `POST /signup` - User registration
- `POST /forget-password` - Password reset request
- `POST /reset-password` - Password reset

### Resource Endpoints
Each resource (employees, clients, projects, tasks, meetings, ratings, attendance, notifications) should implement:
- `GET /{resource}` - List with pagination and filtering
- `GET /{resource}/{id}` - Get single item
- `POST /{resource}` - Create new item
- `PUT /{resource}/{id}` - Update item
- `DELETE /{resource}/{id}` - Delete item

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for detailed API specifications.

## 🎨 Customization

### Theme Configuration
Modify `theme.ts` and `tailwind.config.ts` to customize the application's appearance.

### Adding New Features
1. Create interface in `interfaces/`
2. Add request/response types in `interfaces/request/` and `interfaces/response/`
3. Create API routes in `app/api/{feature}/`
4. Add Redux service in `redux/services/endPoints/`
5. Update `backApi.ts` with new tag types
6. Create UI components and pages

## 🐛 Troubleshooting

### Common Issues

**Issue**: API calls failing with CORS errors
- **Solution**: Ensure backend has proper CORS configuration for your frontend URL

**Issue**: Authentication not persisting
- **Solution**: Check that cookies are being set properly and `BACKEND_URL` is correct

**Issue**: TypeScript errors in Redux services
- **Solution**: Ensure all tag types are added to `backApi.ts` tagTypes array

## 📄 License

This project is licensed under the MIT License.

## 👥 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For issues and questions, please open an issue on the GitHub repository.

---

**Built with ❤️ using Next.js, TypeScript, and Redux Toolkit**
