import { ITask } from '@/interfaces/Task';
import moment from 'moment';

export const TASKS: ITask[] = [
  {
    id: '1',
    name: 'Sketch',
    numero: 1,
    startDate: moment('2024-01-01').calendar(),
    endDate: moment('2024-01-01').calendar(),
    status: 'completed',
    color: '#7EDAAD',
    attachments: ['exemple1.png', 'exemple2.png'],
    notes: 'Nice goob ahmed you start with next task',
  },
  {
    id: '2',
    name: 'Wire Frame',
    numero: 2,
    startDate: moment('2024-01-01').calendar(),
    endDate: moment('2024-01-01').calendar(),
    status: 'completed',
    color: '#7EDAAD',
    attachments: [],
    notes: 'Nice goob ahmed you start with next task',
  },
  {
    id: '3',
    name: 'UI Design',
    numero: 3,
    startDate: moment('2024-01-01').calendar(),
    endDate: moment('2024-01-01').calendar(),
    status: 'in_progress',
    color: '#FFCB43',
    attachments: [],
    notes: '',
  },
  {
    id: '4',
    name: 'Prototype',
    numero: 4,
    startDate: moment('2024-01-01').calendar(),
    endDate: moment('2024-01-01').calendar(),
    status: 'in_progress',
    color: '#E4797A',
    attachments: [],
    notes: '',
  },
];
