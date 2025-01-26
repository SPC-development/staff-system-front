import React from 'react';
import AddTask from '@/components/progress/tasks-details';
import PageHeader from '@/components/ui/navigation/PageHeader';
import TableComponent from '@/components/ui/Table/Table';

const progressAssignTask = () => {
  // Table header data
  const tableHeadData = ["NO. Task", "Task Name", "Start Date", "End Date"]

  // Table row data
  const tableData = [
    [1, "Sketch", "01/05/2024", "20/05/2024"],
    [1, "Sketch", "01/05/2024", "20/05/2024"],
    [1, "Sketch", "01/05/2024", "20/05/2024"],
    [1, "Sketch", "01/05/2024", "20/05/2024"],
  ]
  return (
    <div>
      <PageHeader title="Assign Tasks" addBackButton />
      <h1 className="text-secondary-default mt-12 mb-8 text-3xl">
        Assign Tasks To Project Employees
      </h1>
      <AddTask name="Mohammed Altaweel" postion="UIUX Designer">
        <TableComponent tableHeadData={tableHeadData} tableData={tableData} />
      </AddTask>
      <AddTask name="Mohammed Altaweel" postion="UIUX Designer" />
      <AddTask name="Mohammed Altaweel" postion="UIUX Designer" />
    </div>
  );
};

export default progressAssignTask;
