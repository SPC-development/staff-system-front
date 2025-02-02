import React from 'react';
import PageHeader from '@/components/ui/navigation/PageHeader';
import UserTasks from '@/components/pages/projects/assign-tasks/UserTasks';
import TableComponent from '@/components/ui/Table/Table';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

const AssignTask = () => {
  // Table header data
  const tableHeadData = ['NO. Task', 'Task Name', 'Start Date', 'End Date', ''];

  // Table row data
  const tableData = [
    [
      1,
      'Sketch',
      '01/05/2024',
      '20/05/2024',
      <>
        <DeleteIcon color="secondary" /> <EditIcon color="primary" />
      </>,
    ],
    [
      1,
      'Sketch',
      '01/05/2024',
      '20/05/2024',
      <>
        <DeleteIcon color="secondary" /> <EditIcon color="primary" />
      </>,
    ],
    [
      1,
      'Sketch',
      '01/05/2024',
      '20/05/2024',
      <>
        <DeleteIcon color="secondary" /> <EditIcon color="primary" />
      </>,
    ],
    [
      1,
      'Sketch',
      '01/05/2024',
      '20/05/2024',
      <>
        <DeleteIcon color="secondary" /> <EditIcon color="primary" />
      </>,
    ],
  ];

  return (
    <div>
      <PageHeader title="Assign Tasks" addBackButton />
      <h3 className="text-secondary-default mt-12 mb-8 text-3xl">
        Assign Tasks To Project Employees
      </h3>
      <UserTasks name="Mohammed Altaweel" postion="UIUX Designer">
        <TableComponent tableHeadData={tableHeadData} tableData={tableData} />
      </UserTasks>
      <UserTasks name="Mohammed Altaweel" postion="UIUX Designer" />
      <UserTasks name="Mohammed Altaweel" postion="UIUX Designer" />
    </div>
  );
};

export default AssignTask;
