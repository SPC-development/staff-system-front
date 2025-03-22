import React from 'react';
import MeetingDetails from './MeetingDetails';
import MeetingReminderHeading from './MeetingReminderHeading';
import { MEETING } from '@/mock/MeetingsData';
import AddIcon from '@mui/icons-material/Add';
import Card from '@/components/ui/display/Card';
import IconButton from '@/components/ui/buttons/IconButton';

const MeetingReminder: React.FC = () => {
  return (
    <Card color="white" variant="default" className="w-full px-0 flex flex-col items-center">
      <MeetingReminderHeading />

      {MEETING.map((meeting, index) => (
        <MeetingDetails key={index} title={meeting.project.title} wtih={meeting.createdBy.firstname} />
      ))}

      <div className="w-[90%] mt-10  m-auto">
        <IconButton width="full" icon={<AddIcon />}>
          Send
        </IconButton>
      </div>
    </Card>
  );
};

export default MeetingReminder;
