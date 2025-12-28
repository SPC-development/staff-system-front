import { backApi } from '@/redux/services/backApi';
import Project from '@/interfaces/Project';
import Task from '@/interfaces/Task';
import { CreateProjectRequest, UpdateProjectRequest } from '@/interfaces/request/ProjectRequest';
import { PaginatedApiResponse, ApiResponse } from '@/interfaces/response/ApiResponse';
import { ProjectStatus } from '@/utils/types';

export const projectEndPoints = backApi.injectEndpoints({
  endpoints: (builder) => ({
    getProjects: builder.query<PaginatedApiResponse<Project>, {
      page?: number;
      limit?: number;
      search?: string;
      status?: ProjectStatus;
      clientId?: string;
    }>({
      query: (params) => ({
        url: '/api/projects',
        method: 'GET',
        params,
      }),
      providesTags: ['Projects'],
    }),

    getProject: builder.query<ApiResponse<Project>, string>({
      query: (id) => ({
        url: `/api/projects/${id}`,
        method: 'GET',
      }),
      providesTags: (_result, _error, id) => [{ type: 'Projects', id }],
    }),

    createProject: builder.mutation<ApiResponse<Project>, CreateProjectRequest>({
      query: (projectData) => ({
        url: '/api/projects',
        method: 'POST',
        body: projectData,
      }),
      invalidatesTags: ['Projects'],
    }),

    updateProject: builder.mutation<ApiResponse<Project>, { id: string; data: UpdateProjectRequest }>({
      query: ({ id, data }) => ({
        url: `/api/projects/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Projects', id }, 'Projects'],
    }),

    deleteProject: builder.mutation<ApiResponse<void>, string>({
      query: (id) => ({
        url: `/api/projects/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Projects'],
    }),

    getProjectTasks: builder.query<PaginatedApiResponse<Task>, {
      projectId: string;
      page?: number;
      limit?: number;
    }>({
      query: ({ projectId, ...params }) => ({
        url: `/api/projects/${projectId}/tasks`,
        method: 'GET',
        params,
      }),
      providesTags: (_result, _error, { projectId }) => [{ type: 'Tasks', id: projectId }],
    }),
  }),
});

export const {
  useGetProjectsQuery,
  useGetProjectQuery,
  useCreateProjectMutation,
  useUpdateProjectMutation,
  useDeleteProjectMutation,
  useGetProjectTasksQuery,
} = projectEndPoints;

