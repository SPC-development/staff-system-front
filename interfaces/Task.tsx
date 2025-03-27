import { taskStatus } from '@/utils/types';
import { Moment } from 'moment';
import Employee from './Employee';

export interface Task {
  id: string;
  name: string;
  numero: number;
  color?: string;
  startDate: Moment;
  endDate?: Moment;
  status?: taskStatus;
  attachments?: Array<string>;
  notes?: string;
  employee?: Employee;
  assignedTo?: string;
}

export default Task;
