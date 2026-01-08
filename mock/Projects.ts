import { IProject } from '@/interfaces/Project';
import moment from 'moment';

export const PROJECTS: IProject[] = [
  {
    id: '1',
    deadline: '20 September',
    title: 'Project 1',
    status: 'in_progress',
    startDate: '10 May 2024',
    tasks: [
      {
        id: '1',
        name: 'Task 1',
        startDate: moment('2024-01-01').calendar(),
        employee: {
          id: '1',
          firstname: 'Ellouze',
          lastname: 'Abdellatif',
          position: 'UiUX Designer',
          avatar: '/images/users/avatar.jpeg',
        },
      },
      {
        id: '2',
        name: 'Task 2',
        startDate: moment('2024-01-01').calendar(),
        employee: {
          id: '1',
          firstname: 'Ellouze',
          lastname: 'Abdellatif',
          position: 'UiUX Designer',
          avatar: '/images/users/avatar.jpeg',
        },
      },
      {
        id: '3',
        name: 'Task 3',
        startDate: moment('2024-01-01').calendar(),
        employee: {
          id: '2',
          firstname: 'Eltawil',
          lastname: 'Mohammed',
          position: 'UiUX Designer',
          avatar: '/images/users/avatar.jpeg',
        },
      },
    ],
    percentageProgress: 25,
  },
  {
    id: '2',
    deadline: '20 September',
    title: 'law website',
    status: 'in_progress',
    startDate: '10 May 2024',
    tasks: [
      {
        id: '1',
        name: 'Task 1',
        startDate: moment('2024-01-01').calendar(),
        employee: {
          id: '1',
          firstname: 'Ellouze',
          lastname: 'Abdellatif',
          position: 'UiUX Designer',
          avatar: '/images/users/avatar.jpeg',
        },
      },
    ],
    percentageProgress: 25,
  },
  {
    id: '3',
    deadline: '20 September',
    title: 'law website',
    status: 'completed',
    startDate: '10 May 2024',
    tasks: [
      {
        id: '1',
        name: 'Task 1',
        startDate: moment('2024-01-01').calendar(),
        employee: {
          id: '1',
          firstname: 'Ellouze',
          lastname: 'Abdellatif',
          position: 'UiUX Designer',
          avatar: '/images/users/avatar.jpeg',
        },
      },
    ],
    percentageProgress: 100,
  },
];
