import React from 'react';
import AddTask from '@/components/progress/tasks-details';
// import TableComponent from '@/components/ui/Table/Table';
import PageHeader from '@/components/ui/navigation/PageHeader';

const progressAssignTask = () => {
  return (
    <div>
      <PageHeader title="Assign Tasks" addBackButton />
      <h1 className="text-secondary-default mt-12 mb-8 text-3xl">
        Assign Tasks To Project Employees
      </h1>
      <AddTask name="Mohammed Altaweel" postion="UIUX Designer">
        {/* Table here */}
      </AddTask>
      <AddTask name="Mohammed Altaweel" postion="UIUX Designer" />
      <AddTask name="Mohammed Altaweel" postion="UIUX Designer" />
    </div>
  );
};

export default progressAssignTask;
