import Employee from './Employee';
import Project from './Project';

export interface Meeting {
  id?: string;
  project: Pick<Project, 'id' | 'title'>;
  members: Pick<Employee, 'id' | 'firstname' | 'lastname'>[];
  createdBy: Employee;
  link?: string;
  reminder?: string;
  date: Date;
  duration: number;
}
