import { TaskStatus } from '@/utils/types';
import { IEmployee } from './Employee';

export interface ITask {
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
  employee?: IEmployee;
}