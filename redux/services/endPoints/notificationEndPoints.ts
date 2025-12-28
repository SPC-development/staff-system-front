import { backApi } from '@/redux/services/backApi';
import Notification from '@/interfaces/Notification';
import { PaginatedApiResponse, ApiResponse } from '@/interfaces/response/ApiResponse';

export const notificationEndPoints = backApi.injectEndpoints({
    endpoints: (builder) => ({
        getNotifications: builder.query<PaginatedApiResponse<Notification>, {
            page?: number;
            limit?: number;
            read?: string;
            type?: 'info' | 'warning' | 'error' | 'success';
        }>({
            query: (params) => ({
                url: '/api/notifications',
                method: 'GET',
                params,
            }),
            providesTags: ['Notifications'],
        }),

        createNotification: builder.mutation<ApiResponse<Notification>, Omit<Notification, 'id' | 'createdAt'>>({
            query: (notificationData) => ({
                url: '/api/notifications',
                method: 'POST',
                body: notificationData,
            }),
            invalidatesTags: ['Notifications'],
        }),

        markNotificationsAsRead: builder.mutation<ApiResponse<void>, { notificationIds: string[] }>({
            query: (data) => ({
                url: '/api/notifications',
                method: 'PUT',
                body: data,
            }),
            invalidatesTags: ['Notifications'],
        }),
    }),
});

export const {
    useGetNotificationsQuery,
    useCreateNotificationMutation,
    useMarkNotificationsAsReadMutation,
} = notificationEndPoints;
