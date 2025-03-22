import User from './User';
import Project from './Project';

export interface Meeting {
  id: string;
  project: Pick<Project, 'id' | 'title'>;
  members: Pick<User, 'id' | 'firstname' | 'lastname'>[];
  meetingLink: string;
  reminder: string;
  date: Date;
  startTime: Date;
  endTime: Date;
  Description: string;
  createdBy: User;
  isCreator: Boolean;
}
export default Meeting;
