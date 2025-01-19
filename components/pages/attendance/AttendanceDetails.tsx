'use client';

import React, { useState } from 'react';
import PageHeader from '@/components/ui/navigation/PageHeader';
import { Avatar } from '@mui/material';
import { MonthlyNav } from '@/components/ui/navigation/MonthlyNav';
import { Moment } from 'moment';
import Attendance from '@/interfaces/Attendance';
import Card from '@/components/ui/display/Card';
import { AttendanceData } from '@/mock/AttendanceData';

const AttendanceDetails = () => {
  const [attendances] = useState<Attendance[]>(AttendanceData);

  const onDateChange = (date: Moment) => {
    console.log(date);
  };

  return (
    <div>
      <PageHeader title={'Attendance Report'} />
      <div className="flex justify-between my-3 font-inter">
        <div className="flex flex-row gap-2 items-center">
          <Avatar alt="Remy Sharp" src="/images/users/avatar.jpeg" />
          <span className="font-bold">Mohammed Eltawil</span>
        </div>
        <MonthlyNav onDateChange={onDateChange} />
      </div>
      <div className="mt-10">
        {attendances.map((attendance, index) => (
          <Card
            className="mb-5 flex flex-row justify-between px-10"
            key={index}
          >
            <div className="flex flex-col items-center">
              <label className="font-medium text-secondary-default">Date</label>
              <p>{attendance.date}</p>
            </div>
            <div className="flex flex-col items-center">
              <label className="font-medium text-secondary-default">
                Check in time
              </label>
              <p>{attendance.checkInTime}</p>
              <span className="text-red-light">Late (10 Min)</span>
            </div>
            <div className="flex flex-col items-center">
              <label className="font-medium text-secondary-default">
                Check out time
              </label>
              <p>{attendance.checkOutTime}</p>
              <span className="text-primary-default">On Time</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AttendanceDetails;
