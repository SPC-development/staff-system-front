import React from 'react';
import MeetingDetails from './MeetingDetails';
import MeetingReminderHeading from './MeetingReminderHeading';
import AddIcon from '@mui/icons-material/Add';
import Card from '@/components/ui/display/Card';
import IconButton from '@/components/ui/buttons/IconButton';
import { MEETINGS } from '@/mock/MeetingsData';

const MeetingReminder: React.FC = () => {
  return (
    <Card color="white" variant="default" className="w-full px-0 flex flex-col items-center">
      <MeetingReminderHeading />

      {MEETINGS.map(({ meetTitle, meetWith, reminderColor }, index) => (
        <MeetingDetails key={index} title={meetTitle} wtih={meetWith} color={reminderColor} />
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
