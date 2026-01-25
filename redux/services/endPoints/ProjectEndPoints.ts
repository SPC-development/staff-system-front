import { backApi } from '@/redux/services/backApi';
import { ISignup } from '@/interfaces/request/auth/Signup';

export const ProjectEndPoints = backApi.injectEndpoints({
  endpoints: (builder) => ({
    create: builder.mutation<void, ISignup>({
      query: (projectData) => ({
        url: '/projects',
        method: 'POST',
        body: projectData,
      }),
    }),
  }),
});

export const { useCreateMutation } = ProjectEndPoints;
