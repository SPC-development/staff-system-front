import { ProjectStatus } from '@/utils/types';
import Task from './Task';

export interface Project {
  id: string;
  deadline: string;
  title: string;
  status: ProjectStatus;
  startDate: string;
  tasks: Task[];
  percentageProgress: number;
}

export default Project;
