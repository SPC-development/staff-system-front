import { backApi } from '@/redux/services/backApi';
import { Meeting } from '@/interfaces/Meeting';
import { CreateMeetingRequest, UpdateMeetingRequest } from '@/interfaces/request/MeetingRequest';
import { PaginatedApiResponse, ApiResponse } from '@/interfaces/response/ApiResponse';

export const meetingEndPoints = backApi.injectEndpoints({
    endpoints: (builder) => ({
        getMeetings: builder.query<PaginatedApiResponse<Meeting>, {
            page?: number;
            limit?: number;
            projectId?: string;
            startDate?: string;
            endDate?: string;
        }>({
            query: (params) => ({
                url: '/api/meetings',
                method: 'GET',
                params,
            }),
            providesTags: ['Meetings'],
        }),

        getMeeting: builder.query<ApiResponse<Meeting>, string>({
            query: (id) => ({
                url: `/api/meetings/${id}`,
                method: 'GET',
            }),
            providesTags: (_result, _error, id) => [{ type: 'Meetings', id }],
        }),

        createMeeting: builder.mutation<ApiResponse<Meeting>, CreateMeetingRequest>({
            query: (meetingData) => ({
                url: '/api/meetings',
                method: 'POST',
                body: meetingData,
            }),
            invalidatesTags: ['Meetings'],
        }),

        updateMeeting: builder.mutation<ApiResponse<Meeting>, { id: string; data: UpdateMeetingRequest }>({
            query: ({ id, data }) => ({
                url: `/api/meetings/${id}`,
                method: 'PUT',
                body: data,
            }),
            invalidatesTags: (_result, _error, { id }) => [{ type: 'Meetings', id }, 'Meetings'],
        }),

        deleteMeeting: builder.mutation<ApiResponse<void>, string>({
            query: (id) => ({
                url: `/api/meetings/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Meetings'],
        }),
    }),
});

export const {
    useGetMeetingsQuery,
    useGetMeetingQuery,
    useCreateMeetingMutation,
    useUpdateMeetingMutation,
    useDeleteMeetingMutation,
} = meetingEndPoints;
