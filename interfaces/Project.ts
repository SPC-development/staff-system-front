import { ProjectStatus } from '@/utils/types';
import { ITask } from './Task';

export interface IProject {
  id: string;
  deadline: string;
  title: string;
  status: ProjectStatus;
  startDate: string;
  tasks: ITask[];
  percentageProgress: number;
}
