import { backApi } from '@/redux/services/backApi';
import { Signup } from '@/interfaces/request/auth/Signup';

export const ProjectEndPoints = backApi.injectEndpoints({
  endpoints: (builder) => ({
    create: builder.mutation<void, Signup>({
      query: (projectData) => ({
        url: '/projects',
        method: 'POST',
        body: projectData,
      }),
    }),
  }),
});

export const { useCreateMutation } = ProjectEndPoints;
