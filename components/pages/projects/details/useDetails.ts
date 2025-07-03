// useDetails.ts
import { useState } from 'react';

export interface Task {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
  state: 'COMPLETED' | 'IN PROGRESS' | 'NOT STARTED';
  deliveryDate: string | null;
  attachments: string[];
  notes?: string;
}

export interface UserInfo {
  name: string;
  avatar?: string;
}

const useDetails = () => {
  const [progress, setProgress] = useState(50);
  const [userInfo, setUserInfo] = useState<UserInfo>({
    name: 'Mohammed Eltawil',
  });
  const [dateRange, setDateRange] = useState({
    startDate: '1 May 2024',
    endDate: '15 May 2024',
  });

  const [taskType, setTaskType] = useState('Front-End');

  // Sample tasks data based on the image
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Sketch',
      startDate: '1 May',
      endDate: '5 May',
      state: 'COMPLETED',
      deliveryDate: '4 MAY',
      attachments: ['pdfifvslu394458', 'pdfifvslu394458'],
      notes: 'Nice Slash Ahead You Start With Next Task',
    },
    {
      id: '2',
      title: 'Sketch',
      startDate: '1 May',
      endDate: '5 May',
      state: 'IN PROGRESS',
      deliveryDate: null,
      attachments: ['pdfifvslu394456'],
      notes: '',
    },
    {
      id: '3',
      title: 'Sketch',
      startDate: '1 May',
      endDate: '5 May',
      state: 'NOT STARTED',
      deliveryDate: null,
      attachments: [],
      notes: '',
    },
    {
      id: '4',
      title: 'Sketch',
      startDate: '1 May',
      endDate: '5 May',
      state: 'NOT STARTED',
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
    userInfo,
    dateRange,
    tasks,
    updateTaskNote,
    taskType,
  };
};

export default useDetails;
