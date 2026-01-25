import { Colors, ColorTypeProject, ProjectStatus } from './types';

export const STATUS_PROJECT_COLORS: Record<ProjectStatus, Colors> = {
  completed: 'primary',
  in_progress: 'orange',
  pending: 'red',
};

export const STATUS_PROGRESS_COLORS: Record<ProjectStatus, ColorTypeProject> = {
  completed: 'primary',
  in_progress: 'warning',
  pending: 'error',
};

export const COUNTRIES = [
  { value: 'ps', label: 'Palestine' },
  { value: 'eg', label: 'Egypt' },
];

export const CLASSIFICATIONS = [
  { value: 'vip', label: 'VIP' },
  { value: 'regular', label: 'Regular' },
];

export const EVALUATIONS = [
  { value: 'excellent', label: 'Excellent' },
  { value: 'good', label: 'Good' },
  { value: 'average', label: 'Average' },
];

export const PRE_COOPERATIONS = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
];

export const TOTAL_PROJECTS = [
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3', label: '3' },
];
