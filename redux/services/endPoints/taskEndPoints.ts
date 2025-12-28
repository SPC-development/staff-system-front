import { backApi } from '@/redux/services/backApi';
import Task from '@/interfaces/Task';
import { CreateTaskRequest, UpdateTaskRequest } from '@/interfaces/request/TaskRequest';
import { PaginatedApiResponse, ApiResponse } from '@/interfaces/response/ApiResponse';
import { TaskStatus } from '@/utils/types';

export const taskEndPoints = backApi.injectEndpoints({
    endpoints: (builder) => ({
        getTasks: builder.query<PaginatedApiResponse<Task>, {
            page?: number;
            limit?: number;
            status?: TaskStatus;
            projectId?: string;
            employeeId?: string;
        }>({
            query: (params) => ({
                url: '/api/tasks',
                method: 'GET',
                params,
            }),
            providesTags: ['Tasks'],
        }),

        getTask: builder.query<ApiResponse<Task>, string>({
            query: (id) => ({
                url: `/api/tasks/${id}`,
                method: 'GET',
            }),
            providesTags: (_result, _error, id) => [{ type: 'Tasks', id }],
        }),

        createTask: builder.mutation<ApiResponse<Task>, CreateTaskRequest>({
            query: (taskData) => ({
                url: '/api/tasks',
                method: 'POST',
                body: taskData,
            }),
            invalidatesTags: ['Tasks', 'Projects'],
        }),

        updateTask: builder.mutation<ApiResponse<Task>, { id: string; data: UpdateTaskRequest }>({
            query: ({ id, data }) => ({
                url: `/api/tasks/${id}`,
                method: 'PUT',
                body: data,
            }),
            invalidatesTags: (_result, _error, { id }) => [{ type: 'Tasks', id }, 'Tasks', 'Projects'],
        }),

        deleteTask: builder.mutation<ApiResponse<void>, string>({
            query: (id) => ({
                url: `/api/tasks/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Tasks', 'Projects'],
        }),
    }),
});

export const {
    useGetTasksQuery,
    useGetTaskQuery,
    useCreateTaskMutation,
    useUpdateTaskMutation,
    useDeleteTaskMutation,
} = taskEndPoints;
