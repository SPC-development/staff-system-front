'use client';
import React, { useMemo } from 'react';
import IconButton from '@/components/ui/buttons/IconButton';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import CardUser from '@/components/ui/display/CardUser';
import Card from '@/components/ui/display/Card';
import Table from '@/components/ui/display/Table';
import { TASKS } from '@/mock/Tasks';
import { ITask } from '@/interfaces/Task';

const UserTasks = () => {
  const columns = useMemo(
    () => [
      {
        header: 'NO. Task',
        accessorKey: 'numero',
      },
      {
        header: 'Task Name',
        accessorKey: 'name',
      },
      {
        header: 'Start Date',
        // accessorFn: (row: ITask) => row.startDate.format('DD/MM/YYYY'),
        accessorFn: (row: ITask) => row.startDate,
      },
      {
        header: 'End Date',
        // accessorFn: (row: ITask) => row.endDate?.format('DD/MM/YYYY') ?? '',
        accessorFn: (row: ITask) => row.endDate,
      },
      {
        id: 'actions',
        size: 100,
        header: '',
        cell: (_: ITask) => (
          <div className="float-right">
            <IconButton icon={<EditIcon />} bgColor="white" textColor="orange"></IconButton>
            <IconButton icon={<DeleteIcon />} bgColor="white" textColor="red"></IconButton>
          </div>
        ),
      },
    ],
    []
  );

  return (
    <Card borderColor="primary" color="wight" className="py-6 px-6 mb-8 flex flex-col gap-12">
      <div className="w-full flex justify-between">
        <CardUser
          avatar="/images/users/avatar.jpeg"
          firstname="Mohammed"
          lastname="Altaweel"
          position="UIUX Designer"
        />
        <IconButton icon={<AddIcon />} className="max-w-fit">
          Add Task
        </IconButton>
      </div>
      <Table columns={columns} data={TASKS} />
    </Card>
  );
};

export default UserTasks;
