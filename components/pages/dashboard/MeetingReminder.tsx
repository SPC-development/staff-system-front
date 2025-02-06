import React from 'react';
import MeetingDetails from './MeetingDetails';
import MeetingReminderHeading from './MeetingReminderHeading';
import { meetingsData } from '@/mock/MeetingsData';
import AddIcon from '@mui/icons-material/Add';
import Card from '@/components/ui/display/Card';
import IconButton from '@/components/ui/buttons/IconButton';

const MeetingReminder: React.FC = () => {
  return (
    <Card
      color="white"
      variant="default"
      className="w-full px-0 flex flex-col items-center"
    >
      <MeetingReminderHeading />

      {meetingsData.map(({ meetTitle, meetWtih, reminderColor }, index) => (
        <MeetingDetails
          key={index}
          title={meetTitle}
          wtih={meetWtih}
          color={reminderColor}
        />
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
