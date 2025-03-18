'use client';

import React from 'react';
import PageHeader from '@/components/ui/navigation/PageHeader';
import Calendar from '@/components/ui/display/Calendar';
import './globals.css';
import { MEETING } from '@/mock/MeetingsData';

const Meetings = () => {
  const formattedEvents = MEETING.map((event) => ({
    id: event.id,
    title: event.project.title, // Ensure title is available
    start: new Date(event.startTime), // Convert to Date object
    end: new Date(event.endTime), // Convert to Date object
  }));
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
