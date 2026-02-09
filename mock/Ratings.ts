import { IRating } from "@/interfaces/Rating";

export const RATINGS: IRating[] = [
  {
    id: '1',
    value: 4,
    employee: {
      id: '1',
      firstName: 'Ellouze',
      lastname: 'Abdellatif',
      position: 'UiUX Designer',
      avatar: '/images/users/avatar.jpeg',
    },
    project: {
      id: '1',
      title: 'Project 1',
    },
  },
  {
    id: '2',
    value: 3,
    employee: {
      id: '2',
      firstName: 'Ellouze',
      lastname: 'Abdellatif',
      position: 'UiUX Designer',
      avatar: '/images/users/avatar.jpeg',
    },
    project: {
      id: '1',
      title: 'Project 1',
    },
  },
];
