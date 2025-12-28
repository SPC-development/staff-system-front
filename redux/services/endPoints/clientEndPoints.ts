import { backApi } from '@/redux/services/backApi';
import { Client } from '@/interfaces/Clients';
import { CreateClientRequest, UpdateClientRequest } from '@/interfaces/request/ClientRequest';
import { PaginatedApiResponse, ApiResponse } from '@/interfaces/response/ApiResponse';

export const clientEndPoints = backApi.injectEndpoints({
    endpoints: (builder) => ({
        getClients: builder.query<PaginatedApiResponse<Client>, {
            page?: number;
            limit?: number;
            search?: string;
            classification?: 'individual' | 'company';
            country?: string;
        }>({
            query: (params) => ({
                url: '/api/clients',
                method: 'GET',
                params,
            }),
            providesTags: ['Clients'],
        }),

        getClient: builder.query<ApiResponse<Client>, string>({
            query: (id) => ({
                url: `/api/clients/${id}`,
                method: 'GET',
            }),
            providesTags: (_result, _error, id) => [{ type: 'Clients', id }],
        }),

        createClient: builder.mutation<ApiResponse<Client>, CreateClientRequest>({
            query: (clientData) => ({
                url: '/api/clients',
                method: 'POST',
                body: clientData,
            }),
            invalidatesTags: ['Clients'],
        }),

        updateClient: builder.mutation<ApiResponse<Client>, { id: string; data: UpdateClientRequest }>({
            query: ({ id, data }) => ({
                url: `/api/clients/${id}`,
                method: 'PUT',
                body: data,
            }),
            invalidatesTags: (_result, _error, { id }) => [{ type: 'Clients', id }, 'Clients'],
        }),

        deleteClient: builder.mutation<ApiResponse<void>, string>({
            query: (id) => ({
                url: `/api/clients/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Clients'],
        }),
    }),
});

export const {
    useGetClientsQuery,
    useGetClientQuery,
    useCreateClientMutation,
    useUpdateClientMutation,
    useDeleteClientMutation,
} = clientEndPoints;
