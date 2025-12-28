import { backApi } from '@/redux/services/backApi';
import Employee from '@/interfaces/Employee';
import { CreateEmployeeRequest, UpdateEmployeeRequest } from '@/interfaces/request/EmployeeRequest';
import { PaginatedApiResponse, ApiResponse } from '@/interfaces/response/ApiResponse';

export const employeeEndPoints = backApi.injectEndpoints({
    endpoints: (builder) => ({
        getEmployees: builder.query<PaginatedApiResponse<Employee>, {
            page?: number;
            limit?: number;
            search?: string;
            sortBy?: string;
            sortOrder?: 'asc' | 'desc';
        }>({
            query: (params) => ({
                url: '/api/employees',
                method: 'GET',
                params,
            }),
            providesTags: ['Employees'],
        }),

        getEmployee: builder.query<ApiResponse<Employee>, string>({
            query: (id) => ({
                url: `/api/employees/${id}`,
                method: 'GET',
            }),
            providesTags: (_result, _error, id) => [{ type: 'Employees', id }],
        }),

        createEmployee: builder.mutation<ApiResponse<Employee>, CreateEmployeeRequest>({
            query: (employeeData) => ({
                url: '/api/employees',
                method: 'POST',
                body: employeeData,
            }),
            invalidatesTags: ['Employees'],
        }),

        updateEmployee: builder.mutation<ApiResponse<Employee>, { id: string; data: UpdateEmployeeRequest }>({
            query: ({ id, data }) => ({
                url: `/api/employees/${id}`,
                method: 'PUT',
                body: data,
            }),
            invalidatesTags: (_result, _error, { id }) => [{ type: 'Employees', id }, 'Employees'],
        }),

        deleteEmployee: builder.mutation<ApiResponse<void>, string>({
            query: (id) => ({
                url: `/api/employees/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Employees'],
        }),
    }),
});

export const {
    useGetEmployeesQuery,
    useGetEmployeeQuery,
    useCreateEmployeeMutation,
    useUpdateEmployeeMutation,
    useDeleteEmployeeMutation,
} = employeeEndPoints;
