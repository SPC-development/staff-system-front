'use client';

import React, { useState } from 'react';
import moment, { Moment } from 'moment';
import { ArrowBackIos, ArrowForwardIos } from '@mui/icons-material';

interface MonthlyNavProps {
  onDateChange: (date: Moment) => void;
}

export const MonthlyNav: React.FC<MonthlyNavProps> = ({ onDateChange }) => {
  const [date, setDate] = useState<Moment>(moment().startOf('month'));

  const addMonth = () => {
    setDate(date.clone().add(1, 'month'));
    onDateChange(date);
  };

  const subtractMonth = () => {
    setDate(date.clone().subtract(1, 'month'));
    onDateChange(date);
  };

  return (
    <div className="flex flex-row gap-4 items-center">
      <button onClick={subtractMonth}>
        <ArrowBackIos color="dark" />
      </button>
      <div className=" text-primary-default text-2xl font-bold">
        {date.format('MMMM YYYY')}
      </div>
      <button onClick={addMonth}>
        <ArrowForwardIos color="dark" />
      </button>
    </div>
  );
};
