import Meeting from '@/interfaces/Meeting';

export const MEETING: Meeting[] = [
  {
    id: '1',
    project: { id: '1', title: 'Project 1' }, // Sample project
    members: [
      { id: '1', firstname: 'Ellouze', lastname: 'Abdellatif' },
      { id: '2', firstname: 'Eltawil', lastname: 'Mohammed' },
      { id: '3', firstname: 'Mohamed', lastname: 'Ellouz' },
    ],
    meetingLink: 'https://example.com/meeting-link',
    reminder: '15 Min',
    date: new Date('2025-03-15'),
    startTime: new Date('2025-03-15T10:00:00'),
    endTime: new Date('2025-03-15T11:00:00'),
    Description: 'Kickoff meeting for new project',
    createdBy: { id: '2', firstname: 'Eltawil', lastname: 'Mohammed', role: 'Manager' },
    isCreator: true,
  },
  {
    id: '2',
    project: { id: '2', title: 'Project 2' }, // Sample project
    members: [
      { id: '1', firstname: 'Ellouze', lastname: 'Abdellatif' },
      { id: '2', firstname: 'Eltawil', lastname: 'Mohammed' },
      { id: '3', firstname: 'Mohamed', lastname: 'Ellouz' },
    ],
    meetingLink: 'https://example.com/meeting-link',
    reminder: '15 Min',
    date: new Date('2025-03-12'),
    startTime: new Date('2025-03-12T10:00:00'),
    endTime: new Date('2025-03-12T11:00:00'),
    Description: 'Kickoff meeting for new project',
    createdBy: { id: '2', firstname: 'Eltawil', lastname: 'Mohammed', role: 'Manager' },
    isCreator: false,
  },
  {
    id: '3',
    project: { id: '3', title: 'Project 3' }, // Sample project
    members: [
      { id: '1', firstname: 'Ellouze', lastname: 'Abdellatif' },
      { id: '2', firstname: 'Eltawil', lastname: 'Mohammed' },
    ],
    meetingLink: 'https://example.com/meeting-link',
    reminder: '30 Min',
    date: new Date('2025-03-13'),
    startTime: new Date('2025-03-13T08:00:00'),
    endTime: new Date('2025-03-13T09:00:00'),
    Description: 'Kickoff meeting for new project 3',
    createdBy: { id: '2', firstname: 'Eltawil', lastname: 'Mohammed', role: 'Manager' },
    isCreator: true,
  },
  {
    id: '4',
    project: { id: '1', title: 'Project 4' }, // Sample project
    members: [
      { id: '1', firstname: 'Ellouze', lastname: 'Abdellatif' },
      { id: '2', firstname: 'Eltawil', lastname: 'Mohammed' },
      { id: '3', firstname: 'Mohamed', lastname: 'Ellouz' },
    ],
    meetingLink: 'https://example.com/meeting-link',
    reminder: '15 Min',
    date: new Date('2025-03-14'),
    startTime: new Date('2025-03-14T11:00:00'),
    endTime: new Date('2025-03-14T12:00:00'),
    Description: 'Kickoff meeting for new project',
    createdBy: { id: '2', firstname: 'Eltawil', lastname: 'Mohammed', role: 'Manager' },
    isCreator: false,
  },
];
