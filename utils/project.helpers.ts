import Employee from '@/interfaces/Employee';
import { IProject } from '@/interfaces/Project';

export function getEmployees(project: IProject): Employee[] {
  const employeesMap: { [id: string]: Employee } = {};

  project.tasks?.forEach((task) => {
    if (task.employee) {
      employeesMap[task.employee.id] = task.employee;
    }
  });

  return Object.values(employeesMap);
}

export function countTasksByEmployee(project: IProject, employeeId: string): number {
  return project.tasks?.filter((task) => task.employee?.id === employeeId).length ?? 0;
}
