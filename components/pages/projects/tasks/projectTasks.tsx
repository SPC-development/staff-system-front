'use client';
import ProgressBar from '@/components/ui/display/ProgressBar';
import Badge from '@/components/ui/display/Badge';
import TasksCard from '@/components/ui/display/TaskCard';
import { STATUS_COLORS } from '@/utils/constants';
import React from 'react';
import Text from '@/components/ui/typography/Text';

const ProjectTasks = () => {
  return (
    <div>
      <header className="flex items-center justify-between gap-2">
        <h1 className="text-primary-dark text-4xl font-semibold">
          UIUX Design
        </h1>
        <div className="flex items-center gap-3">
          <Badge className="bg-primary-light text-xl font-normal text-dark">
            1 may 2024
          </Badge>
          <span className="text-primary-default text-3xl font-semibold">-</span>
          <Badge className="bg-primary-light text-xl font-normal text-dark">
            15 may 2024
          </Badge>
        </div>
      </header>
      <div className="flex justify-between mt-14 mb-16">
        <TasksCard
          taskName={'Sketch'}
          taskCardColor={STATUS_COLORS.completed}
        />
        <TasksCard
          taskName={'WireFrame'}
          taskCardColor={STATUS_COLORS.completed}
        />
        <TasksCard
          taskName={'UI Design'}
          taskCardColor={STATUS_COLORS.in_progress}
        />
        <TasksCard
          taskName={'Prototype'}
          taskCardColor={STATUS_COLORS.pending}
        />
      </div>
      <div>
        <div className="flex flex-row justify-between mb-2">
          <Text size="xl" weight="medium" className="text-primary-dark">
            your progress
          </Text>
          <Text size="xl" weight="medium" className="text-primary-dark">
            65%
          </Text>
        </div>
        <ProgressBar value={65} color={STATUS_COLORS['completed']} />
      </div>
    </div>
  );
};

export default ProjectTasks;
