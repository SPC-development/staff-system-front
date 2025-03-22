import { backApi } from '@/redux/services/backApi';
import Meeting from '@/interfaces/Meeting';

export const meetingEndPoints = backApi.injectEndpoints({
  endpoints: (builder) => ({
    getMeetings: builder.query<{ meetings: Meeting[] }, void>({
      query: () => ({
        url: '/meetings',
        method: 'GET',
      }),
    }),
  }),
});

export const { useGetMeetingsQuery } = meetingEndPoints;
