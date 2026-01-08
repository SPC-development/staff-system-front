import Employee from './Employee';
import { IProject } from './Project';

export interface IMeeting {
  id?: string;
  project: Pick<IProject, 'id' | 'title'>;
  members: Pick<Employee, 'id' | 'firstname' | 'lastname'>[];
  createdBy: Employee;
  link?: string;
  reminder?: string;
  date: Date;
  duration: number;
}
