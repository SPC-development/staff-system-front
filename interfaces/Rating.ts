import { IEmployee } from "./Employee";
import { IProject } from "./Project";


export interface IRating {
  id?: string;
  value?: number;
  employee: Pick<IEmployee, 'id' | 'firstName' | 'lastname' | 'avatar' | 'position'>;
  project: Pick<IProject, 'id' | 'title'>;
}
