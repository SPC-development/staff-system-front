'use client';

import React from 'react';
import Card from './Card';
import Task from '@/interfaces/Task';
import { H3, H4 } from '../typography/Heading';
import { Add, Check } from '@mui/icons-material';
import IconButton from '../buttons/IconButton';

const TaskCard = ({
  name,
  color,
  status,
  startDate,
  endDate,
  attachments,
  notes,
}: Readonly<Task & { key: string }>) => {
  return (
    <Card
      borderColor={color}
      color={color}
      className="overflow-hidden !p-0 w-full h-full border-1"
    >
      <header style={{ backgroundColor: color }} className="text-center py-3">
        <H3 className="text-2xl font-semibold text-white-default">{name}</H3>
      </header>
      <div className="bg-white-default px-3 py-5">
        <div className="flex flex-col gap-3 ">
          <div className="w-full flex items-center justify-between">
            <span className="text-secondary-default font-normal text-lg">
              Start Date
            </span>
            <span className="text-secondary-dark font-medium text-lg">
              {startDate.format('D MMMM')}
            </span>
          </div>
          <div className="w-full flex items-center justify-between">
            <span className="text-secondary-default font-normal text-lg">
              End Date
            </span>
            <span className="text-secondary-dark font-medium text-lg">
              {endDate.format('D MMMM')}
            </span>
          </div>
          <div className="w-full flex items-center justify-between">
            <span className="text-secondary-default font-normal text-lg">
              Completed
            </span>
            <IconButton
              disabled={status === 'completed'}
              icon={<Check />}
              className="!p-0"
            ></IconButton>
          </div>
          <div className="w-full flex items-center justify-between">
            <span className="text-secondary-default font-normal text-lg">
              Attachments
            </span>
            <IconButton
              disabled={status === 'completed'}
              icon={<Add />}
              className="!p-0"
            ></IconButton>
          </div>
          {attachments.map((attachment, index) => (
            <div
              key={index}
              className="bg-blue-light text-blue-default text-base font-normal rounded-default p-1"
            >
              {attachment}
            </div>
          ))}
          {notes && (
            <div className="mt-3">
              <H4 className="text-red-light">Notes</H4>
              <p className="bg-beige-default rounded-default p-2 mt-1 text-base font-medium">
                {notes}
              </p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

export default TaskCard;
