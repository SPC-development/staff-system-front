'use client';

import React from 'react';
import PageHeader from '@/components/organisms/PageHeader';
import { Avatar } from '@mui/material';
import { MonthlyNav } from '@/components/organisms/MonthlyNav';
import { Moment } from 'moment';
import Card from '@/components/atoms/Card';
import { ATTENDANCE } from '@/mock/AttendanceData';

interface IAttendanceDetailsProps {
  id: string;
}

const AttendanceDetailsPage = ({ id }: IAttendanceDetailsProps) => {
  const attendance = ATTENDANCE.find((att) => att.id === id);

  if (!attendance) {
    return <h1>Attendance is't found</h1>;
  }

  const onDateChange = (date: Moment) => {
    console.log(date);
  };

  return (
    <div>
      <PageHeader title={'Attendance Report'} />
      <div className="flex sm:flex-row flex-col sm:gap-0 items-center gap-4 justify-between my-3 font-inter">
        <div className="flex flex-row gap-2 items-center">
          <Avatar alt="Remy Sharp" src="/images/users/avatar.jpeg" />
          <span className="font-bold">{attendance.name}</span>
        </div>
        <MonthlyNav onDateChange={onDateChange} />
      </div>
      <div className="mt-10">
        {/* {ATTENDANCE.map((attendance, index) => ( */}
        <Card className="mb-5 flex flex-row justify-between px-10">
          <div className="flex flex-col items-center">
            <label className="font-medium text-secondary-default">Date</label>
            <p>{attendance.date}</p>
          </div>
          <div className="flex flex-col items-center">
            <label className="font-medium text-secondary-default">Check in time</label>
            <p>{attendance.checkInTime}</p>
            <span className="text-red-light">Late (10 Min)</span>
          </div>
          <div className="flex flex-col items-center">
            <label className="font-medium text-secondary-default">Check out time</label>
            <p>{attendance.checkOutTime}</p>
            <span className="text-primary-default">On Time</span>
          </div>
        </Card>
        {/* ))} */}
      </div>
    </div>
  );
};

export default AttendanceDetailsPage;
