'use client';

import React from 'react';
import PageHeader from '@/components/ui/navigation/PageHeader';
import MyCalendar from '@/components/ui/display/Calendar';
import moment from 'moment';

const events = [
  {
    title: 'Design System Planning',
    start: moment.utc('2025-02-02T08:00:00').toDate(),
    end: moment.utc('2025-02-02T09:00:00').toDate(),
  },
  {
    title: 'UX Workshop',
    start: moment.utc('2025-02-04T09:00:00').toDate(),
    end: moment.utc('2025-02-04T10:00:00').toDate(),
  },
  {
    title: 'Project Sync',
    start: moment('2025-02-03T10:00:00').toDate(),
    end: moment('2025-02-03T11:00:00').toDate(),
  },
  {
    title: 'Team Retrospective',
    start: moment('2025-02-16T13:00:00').toDate(),
    end: moment('2025-02-16T14:00:00').toDate(),
  },
  {
    title: 'Design System',
    start: moment('2025-02-07T13:00:00').toDate(),
    end: moment('2025-02-07T14:00:00').toDate(),
  },
  {
    title: 'Design System',
    start: moment('2025-02-07T14:00:00').toDate(),
    end: moment('2025-02-07T15:00:00').toDate(),
  },
  {
    title: 'Team Retrospective',
    start: moment('2025-02-07T10:00:00').toDate(),
    end: moment('2025-02-07T11:00:00').toDate(),
  },
];

const Meetings = () => {
  return (
    <>
      <PageHeader title="Meetings" addBackButton={false} />
      <div className="p-0" style={{ height: '100%' }}>
        <MyCalendar myEventsList={events} />
      </div>
    </>
  );
};
export default Meetings;
