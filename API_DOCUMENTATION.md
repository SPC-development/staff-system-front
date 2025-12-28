# API Documentation

Complete API reference for the Staff Management System frontend endpoints.

## Table of Contents
- [Authentication](#authentication)
- [Employees](#employees)
- [Clients](#clients)
- [Projects](#projects)
- [Tasks](#tasks)
- [Meetings](#meetings)
- [Ratings](#ratings)
- [Attendance](#attendance)
- [Notifications](#notifications)

---

## Authentication

All authenticated endpoints require an `Authorization` header with a Bearer token:
```
Authorization: Bearer <access_token>
```

### Login
**Endpoint**: `POST /api/auth/login`

**Request Body**:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response** (200 OK):
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Cookies Set**:
- `refreshToken` (httpOnly, secure in production)

---

### Refresh Token
**Endpoint**: `POST /api/auth/refresh`

**Authentication**: Requires `refreshToken` cookie

**Response** (200 OK):
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Logout
**Endpoint**: `POST /api/auth/logout`

**Response** (200 OK):
```json
{
  "message": "Successfully logged out"
}
```

**Cookies Cleared**:
- `refreshToken`

---

## Employees

### List Employees
**Endpoint**: `GET /api/employees`

**Authentication**: Required

**Query Parameters**:
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | number | 1 | Page number |
| limit | number | 10 | Items per page |
| search | string | - | Search by name or email |
| sortBy | string | createdAt | Field to sort by |
| sortOrder | string | desc | Sort order (asc/desc) |

**Response** (200 OK):
```json
{
  "data": [
    {
      "id": "emp-123",
      "firstname": "John",
      "lastname": "Doe",
      "email": "john.doe@example.com",
      "phoneNumber": "+1234567890",
      "position": "Software Engineer",
      "employeeType": "Full-time",
      "avatar": "https://example.com/avatar.jpg"
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalItems": 50,
    "itemsPerPage": 10
  },
  "success": true
}
```

---

### Get Employee
**Endpoint**: `GET /api/employees/{id}`

**Authentication**: Required

**Response** (200 OK):
```json
{
  "data": {
    "id": "emp-123",
    "firstname": "John",
    "lastname": "Doe",
    "email": "john.doe@example.com",
    "phoneNumber": "+1234567890",
    "position": "Software Engineer",
    "employeeType": "Full-time",
    "avatar": "https://example.com/avatar.jpg"
  },
  "success": true
}
```

---

### Create Employee
**Endpoint**: `POST /api/employees`

**Authentication**: Required

**Request Body**:
```json
{
  "firstname": "John",
  "lastname": "Doe",
  "email": "john.doe@example.com",
  "phoneNumber": "+1234567890",
  "position": "Software Engineer",
  "employeeType": "Full-time",
  "avatar": "https://example.com/avatar.jpg"
}
```

**Response** (201 Created):
```json
{
  "data": {
    "id": "emp-123",
    "firstname": "John",
    "lastname": "Doe",
    "email": "john.doe@example.com",
    "phoneNumber": "+1234567890",
    "position": "Software Engineer",
    "employeeType": "Full-time",
    "avatar": "https://example.com/avatar.jpg"
  },
  "success": true
}
```

---

### Update Employee
**Endpoint**: `PUT /api/employees/{id}`

**Authentication**: Required

**Request Body**: (All fields optional)
```json
{
  "firstname": "John",
  "lastname": "Doe",
  "position": "Senior Software Engineer"
}
```

**Response** (200 OK):
```json
{
  "data": {
    "id": "emp-123",
    "firstname": "John",
    "lastname": "Doe",
    "email": "john.doe@example.com",
    "position": "Senior Software Engineer"
  },
  "success": true
}
```

---

### Delete Employee
**Endpoint**: `DELETE /api/employees/{id}`

**Authentication**: Required

**Response** (200 OK):
```json
{
  "message": "Employee deleted successfully"
}
```

---

## Clients

### List Clients
**Endpoint**: `GET /api/clients`

**Authentication**: Required

**Query Parameters**:
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | number | 1 | Page number |
| limit | number | 10 | Items per page |
| search | string | - | Search by name |
| classification | string | - | Filter by classification (individual/company) |
| country | string | - | Filter by country |

**Response** (200 OK):
```json
{
  "data": [
    {
      "id": "client-123",
      "name": "Acme Corp",
      "classification": "company",
      "country": "USA",
      "identityNo": "12345678",
      "preCooperation": "yes",
      "totalProjects": 5,
      "image": "https://example.com/logo.jpg"
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 3,
    "totalItems": 30,
    "itemsPerPage": 10
  },
  "success": true
}
```

---

### Get Client
**Endpoint**: `GET /api/clients/{id}`

**Authentication**: Required

**Response** (200 OK):
```json
{
  "data": {
    "id": "client-123",
    "name": "Acme Corp",
    "classification": "company",
    "country": "USA",
    "identityNo": "12345678",
    "preCooperation": "yes",
    "totalProjects": 5,
    "image": "https://example.com/logo.jpg"
  },
  "success": true
}
```

---

### Create Client
**Endpoint**: `POST /api/clients`

**Authentication**: Required

**Request Body**:
```json
{
  "name": "Acme Corp",
  "classification": "company",
  "country": "USA",
  "identityNo": "12345678",
  "preCooperation": "yes",
  "image": "https://example.com/logo.jpg"
}
```

**Response** (201 Created):
```json
{
  "data": {
    "id": "client-123",
    "name": "Acme Corp",
    "classification": "company",
    "country": "USA",
    "identityNo": "12345678",
    "preCooperation": "yes",
    "totalProjects": 0,
    "image": "https://example.com/logo.jpg"
  },
  "success": true
}
```

---

### Update Client
**Endpoint**: `PUT /api/clients/{id}`

**Authentication**: Required

**Request Body**: (All fields optional)
```json
{
  "name": "Acme Corporation",
  "country": "United States"
}
```

**Response** (200 OK):
```json
{
  "data": {
    "id": "client-123",
    "name": "Acme Corporation",
    "country": "United States"
  },
  "success": true
}
```

---

### Delete Client
**Endpoint**: `DELETE /api/clients/{id}`

**Authentication**: Required

**Response** (200 OK):
```json
{
  "message": "Client deleted successfully"
}
```

---

## Projects

### List Projects
**Endpoint**: `GET /api/projects`

**Authentication**: Required

**Query Parameters**:
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | number | 1 | Page number |
| limit | number | 10 | Items per page |
| search | string | - | Search by title |
| status | string | - | Filter by status (completed/in_progress/pending) |
| clientId | string | - | Filter by client ID |

**Response** (200 OK):
```json
{
  "data": [
    {
      "id": "proj-123",
      "title": "Website Redesign",
      "status": "in_progress",
      "startDate": "2024-01-01",
      "deadline": "2024-06-30",
      "percentageProgress": 45,
      "tasks": []
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 4,
    "totalItems": 40,
    "itemsPerPage": 10
  },
  "success": true
}
```

---

### Get Project
**Endpoint**: `GET /api/projects/{id}`

**Authentication**: Required

**Response** (200 OK):
```json
{
  "data": {
    "id": "proj-123",
    "title": "Website Redesign",
    "status": "in_progress",
    "startDate": "2024-01-01",
    "deadline": "2024-06-30",
    "percentageProgress": 45,
    "tasks": [
      {
        "id": "task-1",
        "name": "Design mockups",
        "status": "completed"
      }
    ]
  },
  "success": true
}
```

---

### Create Project
**Endpoint**: `POST /api/projects`

**Authentication**: Required

**Request Body**:
```json
{
  "title": "Website Redesign",
  "startDate": "2024-01-01",
  "deadline": "2024-06-30",
  "status": "pending",
  "clientId": "client-123",
  "description": "Complete website redesign project"
}
```

**Response** (201 Created):
```json
{
  "data": {
    "id": "proj-123",
    "title": "Website Redesign",
    "status": "pending",
    "startDate": "2024-01-01",
    "deadline": "2024-06-30",
    "percentageProgress": 0,
    "tasks": []
  },
  "success": true
}
```

---

### Update Project
**Endpoint**: `PUT /api/projects/{id}`

**Authentication**: Required

**Request Body**: (All fields optional)
```json
{
  "status": "in_progress",
  "percentageProgress": 45
}
```

**Response** (200 OK):
```json
{
  "data": {
    "id": "proj-123",
    "status": "in_progress",
    "percentageProgress": 45
  },
  "success": true
}
```

---

### Delete Project
**Endpoint**: `DELETE /api/projects/{id}`

**Authentication**: Required

**Response** (200 OK):
```json
{
  "message": "Project deleted successfully"
}
```

---

### Get Project Tasks
**Endpoint**: `GET /api/projects/{id}/tasks`

**Authentication**: Required

**Query Parameters**:
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | number | 1 | Page number |
| limit | number | 50 | Items per page |

**Response** (200 OK):
```json
{
  "data": [
    {
      "id": "task-1",
      "name": "Design mockups",
      "status": "completed",
      "startDate": "2024-01-05",
      "deliveryDate": "2024-01-15",
      "employee": {
        "id": "emp-123",
        "firstname": "John",
        "lastname": "Doe"
      }
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 1,
    "totalItems": 5,
    "itemsPerPage": 50
  },
  "success": true
}
```

---

## Tasks

### List Tasks
**Endpoint**: `GET /api/tasks`

**Authentication**: Required

**Query Parameters**:
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | number | 1 | Page number |
| limit | number | 10 | Items per page |
| status | string | - | Filter by status (completed/in_progress/pending) |
| projectId | string | - | Filter by project ID |
| employeeId | string | - | Filter by employee ID |

**Response** (200 OK):
```json
{
  "data": [
    {
      "id": "task-1",
      "name": "Design mockups",
      "status": "completed",
      "startDate": "2024-01-05",
      "deliveryDate": "2024-01-15",
      "endDate": "2024-01-14",
      "notes": "Completed ahead of schedule",
      "color": "#4CAF50",
      "attachments": ["file1.pdf"],
      "employee": {
        "id": "emp-123",
        "firstname": "John",
        "lastname": "Doe"
      }
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 2,
    "totalItems": 20,
    "itemsPerPage": 10
  },
  "success": true
}
```

---

### Get Task
**Endpoint**: `GET /api/tasks/{id}`

**Authentication**: Required

**Response** (200 OK):
```json
{
  "data": {
    "id": "task-1",
    "name": "Design mockups",
    "status": "completed",
    "startDate": "2024-01-05",
    "deliveryDate": "2024-01-15",
    "endDate": "2024-01-14",
    "notes": "Completed ahead of schedule",
    "color": "#4CAF50",
    "attachments": ["file1.pdf"],
    "employee": {
      "id": "emp-123",
      "firstname": "John",
      "lastname": "Doe"
    }
  },
  "success": true
}
```

---

### Create Task
**Endpoint**: `POST /api/tasks`

**Authentication**: Required

**Request Body**:
```json
{
  "name": "Design mockups",
  "projectId": "proj-123",
  "startDate": "2024-01-05",
  "deliveryDate": "2024-01-15",
  "status": "pending",
  "employeeId": "emp-123",
  "notes": "Create initial design mockups",
  "color": "#2196F3"
}
```

**Response** (201 Created):
```json
{
  "data": {
    "id": "task-1",
    "name": "Design mockups",
    "status": "pending",
    "startDate": "2024-01-05",
    "deliveryDate": "2024-01-15"
  },
  "success": true
}
```

---

### Update Task
**Endpoint**: `PUT /api/tasks/{id}`

**Authentication**: Required

**Request Body**: (All fields optional)
```json
{
  "status": "completed",
  "endDate": "2024-01-14"
}
```

**Response** (200 OK):
```json
{
  "data": {
    "id": "task-1",
    "status": "completed",
    "endDate": "2024-01-14"
  },
  "success": true
}
```

---

### Delete Task
**Endpoint**: `DELETE /api/tasks/{id}`

**Authentication**: Required

**Response** (200 OK):
```json
{
  "message": "Task deleted successfully"
}
```

---

## Meetings

### List Meetings
**Endpoint**: `GET /api/meetings`

**Authentication**: Required

**Query Parameters**:
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | number | 1 | Page number |
| limit | number | 10 | Items per page |
| projectId | string | - | Filter by project ID |
| startDate | string | - | Filter by start date (ISO format) |
| endDate | string | - | Filter by end date (ISO format) |

**Response** (200 OK):
```json
{
  "data": [
    {
      "id": "meeting-1",
      "project": {
        "id": "proj-123",
        "title": "Website Redesign"
      },
      "members": [
        {
          "id": "emp-123",
          "firstname": "John",
          "lastname": "Doe"
        }
      ],
      "date": "2024-01-10T14:00:00Z",
      "duration": 60,
      "link": "https://meet.example.com/abc123",
      "reminder": "15 minutes before"
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 2,
    "totalItems": 15,
    "itemsPerPage": 10
  },
  "success": true
}
```

---

### Get Meeting
**Endpoint**: `GET /api/meetings/{id}`

**Authentication**: Required

**Response** (200 OK):
```json
{
  "data": {
    "id": "meeting-1",
    "project": {
      "id": "proj-123",
      "title": "Website Redesign"
    },
    "members": [
      {
        "id": "emp-123",
        "firstname": "John",
        "lastname": "Doe"
      }
    ],
    "date": "2024-01-10T14:00:00Z",
    "duration": 60,
    "link": "https://meet.example.com/abc123",
    "reminder": "15 minutes before"
  },
  "success": true
}
```

---

### Create Meeting
**Endpoint**: `POST /api/meetings`

**Authentication**: Required

**Request Body**:
```json
{
  "projectId": "proj-123",
  "memberIds": ["emp-123", "emp-456"],
  "date": "2024-01-10T14:00:00Z",
  "duration": 60,
  "link": "https://meet.example.com/abc123",
  "reminder": "15 minutes before"
}
```

**Response** (201 Created):
```json
{
  "data": {
    "id": "meeting-1",
    "projectId": "proj-123",
    "date": "2024-01-10T14:00:00Z",
    "duration": 60
  },
  "success": true
}
```

---

### Update Meeting
**Endpoint**: `PUT /api/meetings/{id}`

**Authentication**: Required

**Request Body**: (All fields optional)
```json
{
  "date": "2024-01-10T15:00:00Z",
  "duration": 90
}
```

**Response** (200 OK):
```json
{
  "data": {
    "id": "meeting-1",
    "date": "2024-01-10T15:00:00Z",
    "duration": 90
  },
  "success": true
}
```

---

### Delete Meeting
**Endpoint**: `DELETE /api/meetings/{id}`

**Authentication**: Required

**Response** (200 OK):
```json
{
  "message": "Meeting deleted successfully"
}
```

---

## Ratings

### List Ratings
**Endpoint**: `GET /api/ratings`

**Authentication**: Required

**Query Parameters**:
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | number | 1 | Page number |
| limit | number | 10 | Items per page |
| employeeId | string | - | Filter by employee ID |
| projectId | string | - | Filter by project ID |

**Response** (200 OK):
```json
{
  "data": [
    {
      "id": "rating-1",
      "value": 4.5,
      "employee": {
        "id": "emp-123",
        "firstname": "John",
        "lastname": "Doe",
        "avatar": "https://example.com/avatar.jpg",
        "position": "Software Engineer"
      },
      "project": {
        "id": "proj-123",
        "title": "Website Redesign"
      }
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 1,
    "totalItems": 8,
    "itemsPerPage": 10
  },
  "success": true
}
```

---

### Get Rating
**Endpoint**: `GET /api/ratings/{id}`

**Authentication**: Required

**Response** (200 OK):
```json
{
  "data": {
    "id": "rating-1",
    "value": 4.5,
    "employee": {
      "id": "emp-123",
      "firstname": "John",
      "lastname": "Doe"
    },
    "project": {
      "id": "proj-123",
      "title": "Website Redesign"
    }
  },
  "success": true
}
```

---

### Create Rating
**Endpoint**: `POST /api/ratings`

**Authentication**: Required

**Request Body**:
```json
{
  "employeeId": "emp-123",
  "projectId": "proj-123",
  "value": 4.5
}
```

**Response** (201 Created):
```json
{
  "data": {
    "id": "rating-1",
    "value": 4.5,
    "employeeId": "emp-123",
    "projectId": "proj-123"
  },
  "success": true
}
```

---

### Update Rating
**Endpoint**: `PUT /api/ratings/{id}`

**Authentication**: Required

**Request Body**:
```json
{
  "value": 5.0
}
```

**Response** (200 OK):
```json
{
  "data": {
    "id": "rating-1",
    "value": 5.0
  },
  "success": true
}
```

---

### Delete Rating
**Endpoint**: `DELETE /api/ratings/{id}`

**Authentication**: Required

**Response** (200 OK):
```json
{
  "message": "Rating deleted successfully"
}
```

---

## Attendance

### List Attendance Records
**Endpoint**: `GET /api/attendance`

**Authentication**: Required

**Query Parameters**:
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | number | 1 | Page number |
| limit | number | 10 | Items per page |
| userId | string | - | Filter by user ID |
| startDate | string | - | Filter by start date (ISO format) |
| endDate | string | - | Filter by end date (ISO format) |

**Response** (200 OK):
```json
{
  "data": [
    {
      "id": "att-1",
      "userId": "emp-123",
      "name": "John Doe",
      "photo": "https://example.com/avatar.jpg",
      "date": "2024-01-10",
      "checkInTime": "09:00:00",
      "checkOutTime": "17:30:00",
      "attendanceDays": 20,
      "absenceDays": 2
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 3,
    "totalItems": 30,
    "itemsPerPage": 10
  },
  "success": true
}
```

---

### Get Attendance Record
**Endpoint**: `GET /api/attendance/{id}`

**Authentication**: Required

**Response** (200 OK):
```json
{
  "data": {
    "id": "att-1",
    "userId": "emp-123",
    "name": "John Doe",
    "date": "2024-01-10",
    "checkInTime": "09:00:00",
    "checkOutTime": "17:30:00"
  },
  "success": true
}
```

---

### Create Attendance Record
**Endpoint**: `POST /api/attendance`

**Authentication**: Required

**Request Body**:
```json
{
  "userId": "emp-123",
  "date": "2024-01-10",
  "checkInTime": "09:00:00",
  "checkOutTime": "17:30:00"
}
```

**Response** (201 Created):
```json
{
  "data": {
    "id": "att-1",
    "userId": "emp-123",
    "date": "2024-01-10",
    "checkInTime": "09:00:00",
    "checkOutTime": "17:30:00"
  },
  "success": true
}
```

---

### Update Attendance Record
**Endpoint**: `PUT /api/attendance/{id}`

**Authentication**: Required

**Request Body**: (All fields optional)
```json
{
  "checkOutTime": "18:00:00"
}
```

**Response** (200 OK):
```json
{
  "data": {
    "id": "att-1",
    "checkOutTime": "18:00:00"
  },
  "success": true
}
```

---

### Delete Attendance Record
**Endpoint**: `DELETE /api/attendance/{id}`

**Authentication**: Required

**Response** (200 OK):
```json
{
  "message": "Attendance record deleted successfully"
}
```

---

## Notifications

### List Notifications
**Endpoint**: `GET /api/notifications`

**Authentication**: Required

**Query Parameters**:
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | number | 1 | Page number |
| limit | number | 20 | Items per page |
| read | string | - | Filter by read status (true/false) |
| type | string | - | Filter by type (info/warning/error/success) |

**Response** (200 OK):
```json
{
  "data": [
    {
      "id": "notif-1",
      "userId": "emp-123",
      "title": "New Task Assigned",
      "message": "You have been assigned to task 'Design mockups'",
      "type": "info",
      "read": false,
      "createdAt": "2024-01-10T10:00:00Z",
      "link": "/tasks/task-1"
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 2,
    "totalItems": 25,
    "itemsPerPage": 20
  },
  "success": true
}
```

---

### Create Notification
**Endpoint**: `POST /api/notifications`

**Authentication**: Required

**Request Body**:
```json
{
  "userId": "emp-123",
  "title": "New Task Assigned",
  "message": "You have been assigned to task 'Design mockups'",
  "type": "info",
  "link": "/tasks/task-1"
}
```

**Response** (201 Created):
```json
{
  "data": {
    "id": "notif-1",
    "userId": "emp-123",
    "title": "New Task Assigned",
    "message": "You have been assigned to task 'Design mockups'",
    "type": "info",
    "read": false,
    "createdAt": "2024-01-10T10:00:00Z"
  },
  "success": true
}
```

---

### Mark Notifications as Read
**Endpoint**: `PUT /api/notifications`

**Authentication**: Required

**Request Body**:
```json
{
  "notificationIds": ["notif-1", "notif-2", "notif-3"]
}
```

**Response** (200 OK):
```json
{
  "data": null,
  "message": "Notifications marked as read",
  "success": true
}
```

---

## Error Responses

All endpoints may return the following error responses:

### 400 Bad Request
```json
{
  "message": "Invalid request parameters",
  "errors": {
    "email": ["Email is required"],
    "password": ["Password must be at least 8 characters"]
  }
}
```

### 401 Unauthorized
```json
{
  "message": "Invalid or expired token"
}
```

### 403 Forbidden
```json
{
  "message": "You do not have permission to access this resource"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Server error",
  "error": "Error details"
}
```

---

## Rate Limiting

API endpoints are rate-limited to prevent abuse. The current limits are:
- **Authentication endpoints**: 5 requests per minute
- **Other endpoints**: 100 requests per minute

Rate limit headers are included in responses:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1609459200
```

---

## Pagination

All list endpoints support pagination with the following parameters:
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10, max: 100)

Pagination metadata is included in all list responses:
```json
{
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalItems": 50,
    "itemsPerPage": 10
  }
}
```

---

## Filtering and Sorting

Most list endpoints support filtering and sorting:
- **Filtering**: Use query parameters specific to each endpoint
- **Sorting**: Use `sortBy` and `sortOrder` parameters
  - `sortBy`: Field name to sort by
  - `sortOrder`: `asc` or `desc`

Example:
```
GET /api/employees?sortBy=lastname&sortOrder=asc&position=Engineer
```

---

**For additional support or questions, please refer to the main [README.md](./README.md)**
