import { backApi } from '@/redux/services/backApi';
import Client from '@/interfaces/Client';

export const clientEndPoints = backApi.injectEndpoints({
  endpoints: (builder) => ({
    createClient: builder.mutation<void, Client>({
      query: (clientData) => ({
        url: '/clients',
        method: 'POST',
        body: clientData,
      }),
    }),
  }),
});

export const { useCreateClientMutation } = clientEndPoints;
