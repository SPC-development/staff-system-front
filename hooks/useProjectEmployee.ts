// useDetails.ts
import { ITask } from '@/interfaces/Task';
import { useState } from 'react';

const useProjectEmployee = () => {
  const progress = 50;

  const dateRange = {
    startDate: '1 May 2024',
    endDate: '15 May 2024',
  };

  const taskType = 'Front-End';

  // Sample tasks data based on the image
  const [tasks, setTasks] = useState<ITask[]>([
    {
      id: '1',
      name: 'Sketch',
      startDate: '1 May',
      endDate: '5 May',
      status: 'completed',
      deliveryDate: '4 MAY',
      attachments: ['pdfifvslu394458', 'pdfifvslu394458'],
      notes: 'Nice Slash Ahead You Start With Next Task',
    },
    {
      id: '2',
      name: 'Sketch',
      startDate: '1 May',
      endDate: '5 May',
      status: 'in_progress',
      deliveryDate: null,
      attachments: ['pdfifvslu394456'],
      notes: '',
    },
    {
      id: '3',
      name: 'Sketch',
      startDate: '1 May',
      endDate: '5 May',
      status: 'pending',
      deliveryDate: null,
      attachments: [],
      notes: '',
    },
    {
      id: '4',
      name: 'Sketch',
      startDate: '1 May',
      endDate: '5 May',
      status: 'completed',
      deliveryDate: null,
      attachments: [],
      notes: '',
    },
  ]);

  const updateTaskNote = (taskId: string, note: string) => {
    setTasks((prevTasks) => prevTasks.map((task) => (task.id === taskId ? { ...task, notes: note } : task)));
  };

  return {
    progress,
    dateRange,
    tasks,
    updateTaskNote,
    taskType,
  };
};

export default useProjectEmployee;
