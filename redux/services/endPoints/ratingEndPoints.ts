import { backApi } from '@/redux/services/backApi';
import { Rating } from '@/interfaces/Rating';
import { CreateRatingRequest, UpdateRatingRequest } from '@/interfaces/request/RatingRequest';
import { PaginatedApiResponse, ApiResponse } from '@/interfaces/response/ApiResponse';

export const ratingEndPoints = backApi.injectEndpoints({
    endpoints: (builder) => ({
        getRatings: builder.query<PaginatedApiResponse<Rating>, {
            page?: number;
            limit?: number;
            employeeId?: string;
            projectId?: string;
        }>({
            query: (params) => ({
                url: '/api/ratings',
                method: 'GET',
                params,
            }),
            providesTags: ['Ratings'],
        }),

        getRating: builder.query<ApiResponse<Rating>, string>({
            query: (id) => ({
                url: `/api/ratings/${id}`,
                method: 'GET',
            }),
            providesTags: (_result, _error, id) => [{ type: 'Ratings', id }],
        }),

        createRating: builder.mutation<ApiResponse<Rating>, CreateRatingRequest>({
            query: (ratingData) => ({
                url: '/api/ratings',
                method: 'POST',
                body: ratingData,
            }),
            invalidatesTags: ['Ratings'],
        }),

        updateRating: builder.mutation<ApiResponse<Rating>, { id: string; data: UpdateRatingRequest }>({
            query: ({ id, data }) => ({
                url: `/api/ratings/${id}`,
                method: 'PUT',
                body: data,
            }),
            invalidatesTags: (_result, _error, { id }) => [{ type: 'Ratings', id }, 'Ratings'],
        }),

        deleteRating: builder.mutation<ApiResponse<void>, string>({
            query: (id) => ({
                url: `/api/ratings/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Ratings'],
        }),
    }),
});

export const {
    useGetRatingsQuery,
    useGetRatingQuery,
    useCreateRatingMutation,
    useUpdateRatingMutation,
    useDeleteRatingMutation,
} = ratingEndPoints;
