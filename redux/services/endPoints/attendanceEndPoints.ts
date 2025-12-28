import { backApi } from '@/redux/services/backApi';
import Attendance from '@/interfaces/Attendance';
import { CreateAttendanceRequest, UpdateAttendanceRequest } from '@/interfaces/request/AttendanceRequest';
import { PaginatedApiResponse, ApiResponse } from '@/interfaces/response/ApiResponse';

export const attendanceEndPoints = backApi.injectEndpoints({
    endpoints: (builder) => ({
        getAttendanceRecords: builder.query<PaginatedApiResponse<Attendance>, {
            page?: number;
            limit?: number;
            userId?: string;
            startDate?: string;
            endDate?: string;
        }>({
            query: (params) => ({
                url: '/api/attendance',
                method: 'GET',
                params,
            }),
            providesTags: ['Attendance'],
        }),

        getAttendanceRecord: builder.query<ApiResponse<Attendance>, string>({
            query: (id) => ({
                url: `/api/attendance/${id}`,
                method: 'GET',
            }),
            providesTags: (_result, _error, id) => [{ type: 'Attendance', id }],
        }),

        createAttendanceRecord: builder.mutation<ApiResponse<Attendance>, CreateAttendanceRequest>({
            query: (attendanceData) => ({
                url: '/api/attendance',
                method: 'POST',
                body: attendanceData,
            }),
            invalidatesTags: ['Attendance'],
        }),

        updateAttendanceRecord: builder.mutation<ApiResponse<Attendance>, { id: string; data: UpdateAttendanceRequest }>({
            query: ({ id, data }) => ({
                url: `/api/attendance/${id}`,
                method: 'PUT',
                body: data,
            }),
            invalidatesTags: (_result, _error, { id }) => [{ type: 'Attendance', id }, 'Attendance'],
        }),

        deleteAttendanceRecord: builder.mutation<ApiResponse<void>, string>({
            query: (id) => ({
                url: `/api/attendance/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Attendance'],
        }),
    }),
});

export const {
    useGetAttendanceRecordsQuery,
    useGetAttendanceRecordQuery,
    useCreateAttendanceRecordMutation,
    useUpdateAttendanceRecordMutation,
    useDeleteAttendanceRecordMutation,
} = attendanceEndPoints;
