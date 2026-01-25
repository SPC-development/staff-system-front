'use client';

import React from 'react';
import MeetingReminder from '@/components/pages/DashboardPage/MeetingReminder';
import BestEmployeesCard from './BestEmployeesCard';
import CurrentProjectsCard from './CurrentProjectsCard';
import TotalCountCard from './TotalCountCard';
import RevenueChart from './RevenueChart';
import OverviewCircle from './OverviewCircle';
import AttendanceTable, { AttendanceRecord } from './AttendanceTable';

/**
 * Mock Data
 */
const attendanceData: AttendanceRecord[] = [
  {
    name: 'Mohammed Eltawil',
    id: '93874563',
    attendance: 25,
    absence: 2,
    status: 'Part Time',
    avatar: '/images/users/avatar.jpeg',
    role: 'UXUI Designer',
  },
  {
    name: 'Mohammed Eltawil',
    id: '93874563',
    attendance: 25,
    absence: 2,
    status: 'Full Time',
    avatar: '/images/users/avatar.jpeg',
    role: 'UXUI Designer',
  },
  {
    name: 'Mohammed Eltawil',
    id: '93874563',
    attendance: 25,
    absence: 2,
    status: 'Part Time',
    avatar: '/images/users/avatar.jpeg',
    role: 'UXUI Designer',
  },
  {
    name: 'Mohammed Eltawil',
    id: '93874563',
    attendance: 25,
    absence: 2,
    status: 'Full Time',
    avatar: '/images/users/avatar.jpeg',
    role: 'UXUI Designer',
  },
];

export default function OwnerDashboardPage() {
  return (
    <div className="w-full flex flex-col gap-8 pb-10">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <BestEmployeesCard />
        <CurrentProjectsCard />
        <TotalCountCard title="Total Freelancers" count={120} />
        <TotalCountCard title="Total Official Employees" count={80} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <RevenueChart />
        <OverviewCircle />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <AttendanceTable data={attendanceData} />

        <div className="xl:col-span-4 bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          {' '}
          <MeetingReminder />
        </div>
      </div>
    </div>
  );
}
