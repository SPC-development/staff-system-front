import { TaskStatus } from '@/utils/types';
import Employee from './Employee';

export interface Task {
  id: string;
  name: string;
  numero?: number;
  color?: string;
  startDate: string;
  endDate?: string;
  deliveryDate?: string | null;
  status?: TaskStatus;
  attachments?: Array<string>;
  notes?: string;
  employee?: Employee;
}

export default Task;
