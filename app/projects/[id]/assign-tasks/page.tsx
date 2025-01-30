import React from 'react';
import PageHeader from '@/components/ui/navigation/PageHeader';
import AssignTask from '@/components/pages/projects/assign-tasks/AssignTasks';

const AssignTaskPage = () => {
  
  return (
    <div>
      <PageHeader title="Assign Tasks" addBackButton />
      <h3 className="text-secondary-default mt-12 mb-8 text-3xl">
        Assign Tasks To Project Employees
      </h3>
      <AssignTask />
    </div>
  );
};

export default AssignTaskPage;
