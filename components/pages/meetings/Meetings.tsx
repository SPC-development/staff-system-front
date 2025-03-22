'use client';

import React from 'react';
import PageHeader from '@/components/ui/navigation/PageHeader';
import Calendar from '@/components/ui/display/Calendar';
import './globals.css';
import { useGetMeetingsQuery } from '@/redux/services/endPoints/meetingEndPoints';

const Meetings = () => {
  const { data } = useGetMeetingsQuery();
  const formattedEvents =
    data?.meetings.map((event) => ({
      id: event.id,
      title: event.project.title, // Ensure title is available
      start: new Date(event.startTime), // Convert to Date object
      end: new Date(event.endTime), // Convert to Date object
    })) || [];
  return (
    <>
      <PageHeader title="Meetings" addBackButton={false} />
      <div className="p-0 h-full">
        <Calendar events={formattedEvents} />
      </div>
    </>
  );
};
export default Meetings;
