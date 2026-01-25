import type { Meeting } from '../components/pages/MeetingsPage/MeetingCard';

function pad(n: number) {
  return String(n).padStart(2, '0');
}
function toYMD(d: Date) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
function addDays(d: Date, n: number) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

const base = new Date();
const Y = base.getFullYear();
const M = base.getMonth(); // same month

function dateOf(day: number) {
  return toYMD(new Date(Y, M, day));
}

export const MeetingsList: Meeting[] = [
  {
    id: '1',
    title: 'Design System',
    date: toYMD(new Date()),
    start: '08:00',
    end: '09:00',
    status: 'UPCOMING',
    description: 'Weekly sync',
    link: 'https://meet.google.com/',
    reminder: '1_hour',
    members: [1, 2],
  },
  {
    id: '2',
    title: 'Design System',
    date: toYMD(addDays(new Date(), 1)),
    start: '10:30',
    end: '11:00',
    status: 'UPCOMING',
    reminder: '30_minutes',
    members: [2, 3],
  },
  {
    id: '3',
    title: 'Design System',
    date: toYMD(addDays(new Date(), -1)),
    start: '08:30',
    end: '09:30',
    status: 'COMPLETED',
    description: 'Completed meeting example',
    reminder: '1_hour',
    members: [1, 3, 4],
  },
  {
    id: '4',
    title: 'Design System',
    date: dateOf(2),
    start: '09:00',
    end: '10:00',
    status: 'UPCOMING',
    description: 'Component review',
    link: 'https://meet.google.com/',
    reminder: '30_minutes',
    members: [1, 2],
  },
  {
    id: '5',
    title: 'Design System',
    date: dateOf(3),
    start: '11:00',
    end: '12:00',
    status: 'UPCOMING',
    description: 'UI sync',
    link: 'https://meet.google.com/',
    reminder: '1_hour',
    members: [2, 3],
  },
  {
    id: '6',
    title: 'Design System',
    date: dateOf(4),
    start: '08:30',
    end: '09:15',
    status: 'UPCOMING',
    description: 'Quick standup',
    link: 'https://meet.google.com/',
    reminder: '10_minutes',
    members: [1, 3],
  },

  // same date as next one, different time ✅
  {
    id: '7',
    title: 'Design System',
    date: dateOf(5),
    start: '10:00',
    end: '11:00',
    status: 'UPCOMING',
    description: 'Sprint planning',
    link: 'https://meet.google.com/',
    reminder: '15_minutes',
    members: [1, 2, 3],
  },
  {
    id: '8',
    title: 'Design System',
    date: dateOf(5),
    start: '12:30',
    end: '13:00',
    status: 'UPCOMING',
    description: 'Design QA',
    link: 'https://meet.google.com/',
    reminder: '10_minutes',
    members: [2, 4],
  },

  {
    id: '9',
    title: 'Design System',
    date: dateOf(6),
    start: '14:00',
    end: '15:00',
    status: 'UPCOMING',
    description: 'Review backlog',
    link: 'https://meet.google.com/',
    reminder: '30_minutes',
    members: [1, 4],
  },
  {
    id: '10',
    title: 'Design System',
    date: dateOf(7),
    start: '09:30',
    end: '10:30',
    status: 'UPCOMING',
    description: 'Tokens + colors',
    link: 'https://meet.google.com/',
    reminder: '15_minutes',
    members: [3, 4],
  },

  // same date as next one, different time ✅
  {
    id: '11',
    title: 'Design System',
    date: dateOf(8),
    start: '08:00',
    end: '09:00',
    status: 'UPCOMING',
    description: 'Typography update',
    link: 'https://meet.google.com/',
    reminder: '30_minutes',
    members: [1, 2],
  },
  {
    id: '12',
    title: 'Design System',
    date: dateOf(8),
    start: '16:00',
    end: '17:00',
    status: 'UPCOMING',
    description: 'Icons audit',
    link: 'https://meet.google.com/',
    reminder: '1_hour',
    members: [2, 3, 4],
  },

  {
    id: '13',
    title: 'Design System',
    date: dateOf(10),
    start: '10:15',
    end: '11:00',
    status: 'UPCOMING',
    description: 'Layout grid discussion',
    link: 'https://meet.google.com/',
    reminder: '10_minutes',
    members: [1, 3],
  },
  {
    id: '14',
    title: 'Design System',
    date: dateOf(12),
    start: '13:00',
    end: '14:00',
    status: 'UPCOMING',
    description: 'Library release notes',
    link: 'https://meet.google.com/',
    reminder: '30_minutes',
    members: [1, 2, 4],
  },

  // same date as next one, different time ✅
  {
    id: '15',
    title: 'Design System',
    date: dateOf(15),
    start: '09:00',
    end: '09:45',
    status: 'UPCOMING',
    description: 'Bug triage',
    link: 'https://meet.google.com/',
    reminder: '15_minutes',
    members: [2, 3],
  },
  {
    id: '16',
    title: 'Design System',
    date: dateOf(15),
    start: '11:30',
    end: '12:30',
    status: 'UPCOMING',
    description: 'Accessibility review',
    link: 'https://meet.google.com/',
    reminder: '30_minutes',
    members: [1, 4],
  },

  // same date as next one, different time ✅
  {
    id: '17',
    title: 'Design System',
    date: dateOf(18),
    start: '08:00',
    end: '09:00',
    status: 'UPCOMING',
    description: 'Weekly sync',
    link: 'https://meet.google.com/',
    reminder: '1_hour',
    members: [1, 2, 3, 4],
  },
  {
    id: '18',
    title: 'Design System',
    date: dateOf(18),
    start: '17:00',
    end: '18:00',
    status: 'UPCOMING',
    description: 'Retro',
    link: 'https://meet.google.com/',
    reminder: '30_minutes',
    members: [2, 3],
  },
];
