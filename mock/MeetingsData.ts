import { Meeting } from '@/interfaces/Meeting';
import { Colors } from '@/utils/types';

export const meetingsData: { meetTitle: string; meetWith: string; reminderColor: Colors }[] = [
  {
    meetTitle: 'today at 5pm',
    meetWith: 'owner meeting',
    reminderColor: 'primary',
  },
  {
    meetTitle: 'today at 5pm',
    meetWith: 'owner meeting',
    reminderColor: 'orange',
  },
  {
    meetTitle: 'today at 5pm',
    meetWith: 'owner meeting',
    reminderColor: 'secondary',
  },
  {
    meetTitle: 'today at 5pm',
    meetWith: 'owner meeting',
    reminderColor: 'red',
  },
];
