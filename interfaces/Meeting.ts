import { IEmployee } from './Employee';
import { IProject } from './Project';

export interface IMeeting {
  id?: string;
  project: Pick<IProject, 'id' | 'title'>;
  members: Pick<IEmployee, 'id' | 'firstName' | 'lastname'>[];
  createdBy: IEmployee;
  link?: string;
  reminder?: string;
  date: Date;
  duration: number;
}
