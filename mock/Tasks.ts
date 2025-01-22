import Task from '@/interfaces/Task';
import moment from 'moment';

export const TASKS: Task[] = [
  {
    id: '1',
    name: 'Sketch',
    startDate: moment('01-01-2024'),
    endDate: moment('01-10-2024'),
    status: 'completed',
    color: '#7EDAAD',
    attachments: [
      'exemple1.png',
      'exemple2.png',
    ],
    notes: 'Nice goob ahmed you start with next task',
  },
  {
    id: '2',
    name: 'Wire Frame',
    startDate: moment('01-01-2024'),
    endDate: moment('01-10-2024'),
    status: 'completed',
    color: '#7EDAAD',
    attachments: [

    ],
    notes: 'Nice goob ahmed you start with next task',
  },
  {
    id: '3',
    name: 'UI Design',
    startDate: moment('01-01-2024'),
    endDate: moment('01-10-2024'),
    status: 'in_progress',
    color: '#FFCB43',
    attachments: [

    ],
    notes: '',
  },
  {
    id: '4',
    name: 'Prototype',
    startDate: moment('01-01-2024'),
    endDate: moment('01-10-2024'),
    status: 'in_progress',
    color: '#E4797A',
    attachments: [

    ],
    notes: '',
  },
];
