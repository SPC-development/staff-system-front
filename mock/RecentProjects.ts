import { projectStatus } from '@/utils/types';

export const RECENT_PROJECTS: {
  id: number;
  deadline: string;
  projectTitle: string;
  projectStatus: projectStatus;
  startDate: string;
  members: number;
  percentageProgress: number;
  percentage: number;
}[] = [
  {
    id: 1,
    deadline: '20 September',
    projectTitle: 'law website',
    projectStatus: 'in_progress',
    startDate: '10 May 2024',
    members: 4,
    percentageProgress: 25,
    percentage: 25,
  },
  {
    id: 2,
    deadline: '20 September',
    projectTitle: 'law website',
    projectStatus: 'in_progress',
    startDate: '10 May 2024',
    members: 4,
    percentageProgress: 25,
    percentage: 25,
  },
  {
    id: 3,
    deadline: '20 September',
    projectTitle: 'law website',
    projectStatus: 'completed',
    startDate: '10 May 2024',
    members: 4,
    percentageProgress: 100,
    percentage: 100,
  },
  {
    id: 4,
    deadline: '20 September',
    projectTitle: 'law website',
    projectStatus: 'pending',
    startDate: '10 May 2024',
    members: 4,
    percentageProgress: 25,
    percentage: 25,
  },
];
