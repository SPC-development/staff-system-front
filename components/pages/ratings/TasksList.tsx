'use client';

import { useEffect, useMemo, useState } from 'react';
import Table from '@/components/ui/display/Table';
import Task from '@/interfaces/Task';
import { TASKS } from '@/mock/Tasks';

const TasksList = () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const columns = useMemo(
    () => [
      {
        header: 'Task',
        accessorKey: 'name',
      },
      {
        header: 'Date',
        accessorFn: (row: Task) => row.startDate.format('DD/MM/YYYY'),
      },
      {
        header: 'Deliver State',
        accessorKey: 'status',
      },
    ],
    []
  );

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setTasks(TASKS);
    }
  }, []);

  return <Table columns={columns} data={tasks} />;
};

export default TasksList;
