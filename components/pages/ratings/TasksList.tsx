'use client';

import { useEffect, useMemo, useState } from 'react';
import Table from '@/components/ui/display/Table';
import { TASKS } from '@/mock/Tasks';
import { ITask } from '@/interfaces/Task';

const TasksList = () => {
  const [tasks, setTasks] = useState<ITask[]>([]);

  const columns = useMemo(
    () => [
      {
        header: 'Task',
        accessorKey: 'name',
      },
      {
        header: 'Date',
        // accessorFn: (row: ITask) => row.startDate.format('DD/MM/YYYY'),
        accessorFn: (row: ITask) => row.startDate,
      },
      {
        header: 'Deliver State',
        accessorKey: 'status',
      },
    ],
    []
  );

  useEffect(() => {
    setTasks(TASKS);
  }, []);

  return <Table columns={columns} data={tasks} />;
};

export default TasksList;
