'use client';

import React, { ReactNode } from 'react';
import Badge from './Badge';
import Card from './Card';
import { STATUS_COLORS } from '@/utils/constants';
import { projectStatus } from '@/utils/types';

interface RecentProgressCardProps {
  children: ReactNode;
  deadline: string;
  status: projectStatus;
  title: string;
  startedAt: string;
  membersCount: number;
  percentage: number;
  onClick?: () => void;
}

const ProjectCard: React.FC<RecentProgressCardProps> = ({
  children,
  deadline,
  status,
  title,
  startedAt,
  membersCount,
  percentage,
  onClick,
}) => {
  const CardItem: React.FC<{ children: ReactNode }> = ({ children }) => {
    return (
      <div className="flex flex-row justify-between w-full my-2">
        {children}
      </div>
    );
  };

  return (
    <Card
      borderColor="primary"
      color="white"
      variant="default"
      className="cursor-pointer"
    >
      <div className="flex flex-col w-full" onClick={onClick}>
        <CardItem>
          <span className="text-secondary-default uppercase">
            DEADLINE {deadline}
          </span>
          <Badge
            variant="default"
            textColor="white"
            bgColor={STATUS_COLORS[status]}
          >
            {status}
          </Badge>
        </CardItem>
        <CardItem>
          <span className="text-2xl font-bold">{title}</span>
        </CardItem>
        <CardItem>
          <span className="text-secondary-default">Start Date</span>
          <span className="text-secondary-dark">{startedAt}</span>
        </CardItem>
        <CardItem>
          <span className="text-secondary-default">Members</span>
          <span className="text-secondary-dark">{membersCount} Members</span>
        </CardItem>
        <CardItem>
          <span className="text-secondary-default">Project Progress</span>
          <span className="text-secondary-dark">{percentage} %</span>
        </CardItem>
      </div>
      {children}
    </Card>
  );
};

export default ProjectCard;
