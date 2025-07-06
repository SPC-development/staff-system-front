'use client';

import React from 'react';

import Text from '../typography/Text';

interface DateRangeProps {
  startDate: string;
  endDate: string;
}

const DateRange: React.FC<DateRangeProps> = ({ startDate, endDate }) => {
  return (
    <Text size="xl">
      <span className="bg-gray-50 rounded-md p-2">{startDate}</span>
      {' - '}
      <span className="bg-gray-50 rounded-md p-2">{endDate}</span>
    </Text>
  );
};

export default DateRange;
