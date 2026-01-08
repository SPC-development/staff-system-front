import Employee from './Employee';
import Project from './Project';

export interface IRating {
  id?: string;
  value?: number;
  employee: Pick<Employee, 'id' | 'firstname' | 'lastname' | 'avatar' | 'position'>;
  project: Pick<Project, 'id' | 'title'>;
}
