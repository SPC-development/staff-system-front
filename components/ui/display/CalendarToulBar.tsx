'use client';

import React, { useState } from 'react';
import { ToolbarProps } from 'react-big-calendar';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import AddIcon from '@mui/icons-material/Add';
import IconButton from '@/components/ui/buttons/IconButton';
import { PATHS } from '@/utils/router.helper';
import { useRouter } from 'next/navigation';

const CalendarToolbar = (props: ToolbarProps) => {
  const router = useRouter();
  // Navigate to the previous and next date
  const handlePrev = () => {
    props.onNavigate('PREV');
  };

  const handleNext = () => {
    props.onNavigate('NEXT');
  };

  const [selected, setSelected] = useState<'week' | 'month'>('week');

  const handleButtonClick = (view: 'week' | 'month') => {
    setSelected(view); // Set the selected view
    props.onView(view); // Trigger the `onView` callback passed via props
  };
  const handleAddMeetingClick = () => router.push(PATHS.MEETINGS.CREATE);
  return (
    <div className="flex justify-between items-center py-2">
      {/* Left section with date and back/forward buttons */}
      <div className="flex items-center">
        <button onClick={handlePrev} className="bg-white-default hover:bg-gray-200 text-gray-700 border">
          <ChevronLeftIcon />
        </button>
        <span className="mr-4">
          {props.label.split(' ')[0]} {new Date().getFullYear()}
        </span>

        {/* The current date or label */}
        <button onClick={handleNext} className="bg-white-default hover:bg-gray-200 text-gray-700 border ">
          <ChevronRightIcon />
        </button>
      </div>

      {/* Right section with Add Event button */}
      <div className="flex space-x-2 py-2">
        <div className="flex items-center justify-start bg-gray-200 py-2 px-4 rounded-md space-x-4">
          <button
            className={`border p-2 rounded-md transition-all ${
              selected === 'week' ? 'bg-white-default text-black' : 'bg-gray-200 text-black'
            } hover:bg-white-default hover:text-black`}
            onClick={() => handleButtonClick('week')}
          >
            Week
          </button>

          <button
            className={`border p-2 rounded-md transition-all ${
              selected === 'month' ? 'bg-white-default text-black' : 'bg-gray-200 text-black'
            } hover:bg-white-default hover:text-black`}
            onClick={() => handleButtonClick('month')}
          >
            Month
          </button>
        </div>

        <IconButton width="full" icon={<AddIcon />} onClick={handleAddMeetingClick}>
          New Meeting
        </IconButton>
      </div>
    </div>
  );
};

export default CalendarToolbar;
