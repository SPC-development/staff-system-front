'use client';
import React, { ReactNode } from 'react';
import { Avatar } from '@mui/material';
import IconButton from '@/components/ui/buttons/IconButton';

interface UserTaskProps {
  children?: ReactNode;
  name: string;
  postion: string;
}

const UserTasks: React.FC<UserTaskProps> = ({ children, name, postion }) => {
  return (
    <div className="border-1 border-solid border-primary-default rounded-lg p-6 mb-9">
      <div className="flex justify-between">
        <div className="flex">
          <Avatar src="/images/users/avatar.jpeg" />
          <div className="ml-3">
            <div>{postion}</div>
            <div className="text-secondary-default">{name}</div>
          </div>
        </div>
        <IconButton icon className="max-w-fit">
          Add Task +
        </IconButton>
      </div>
      {children}
    </div>
  );
};

export default UserTasks;
