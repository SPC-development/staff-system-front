import React from 'react';
import PageHeader from '@/components/organisms/PageHeader';
import UserTasks from '@/components/pages/ProjectsPage/assign-tasks/UserTasks';
import { H3 } from '@/components/atoms/Heading';

const AssignTask = () => {
  return (
    <div>
      <PageHeader title="Assign Tasks" addBackButton />
      <H3 className="text-secondary-default mt-12 mb-8 text-3xl">Assign Tasks To Project Employees</H3>
      <UserTasks />
      <UserTasks />
      <UserTasks />
    </div>
  );
};

export default AssignTask;
