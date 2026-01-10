'use client';

import React from 'react';

import Text from '../../atoms/Text';
import Badge from '../../atoms/Badge';

interface DateRangeProps {
  startDate: string;
  endDate: string;
}

const DateRange: React.FC<DateRangeProps> = ({ startDate, endDate }) => {
  return (
    <Text size="xl" className="flex gap-2">
      <Badge textColor="dark">{startDate}</Badge>
      {' - '}
      <Badge textColor="dark">{endDate}</Badge>
    </Text>
  );
};

export default DateRange;
