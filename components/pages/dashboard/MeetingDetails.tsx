import React from 'react';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import { Colors } from '@/utils/types';
import { Divider } from '@/components/ui/typography/Divider';

type MeetingReminderProps = {
  title: string;
  wtih: string;
  color: Colors;
};

const MeetingDetails: React.FC<MeetingReminderProps> = ({
  title,
  wtih,
  color,
}) => {
  return (
    <>
      <div className="w-full flex flex-row gap-2 pl-6 py-1">
        <div
          className={`w-gap-12 h-gap-12 rounded-md flex justify-center items-center bg-${color}-light`}
        >
          <CalendarTodayOutlinedIcon
            fontSize="inherit"
            className={`w-5 h-5 text-${color}-default`}
          />
        </div>
        <div>
          <p className="font-inter text-medium text-secondary-dark">
            {`You have a meeting ${title}`}
          </p>
          <p className={`text-base text-${color}-default`}>{wtih}</p>
        </div>
      </div>
      <Divider className="ml-3" />

      {/* <div className="w-full flex flex-col pl-2 py-1">
      <div className="w-full flex items-center space-x-1 pl-3">
        <div
          className={`w-gap-12 h-gap-12 rounded-md flex justify-center items-center bg-${color}-light`}
        >
          <CalendarTodayOutlinedIcon fontSize="inherit" className={`w-5 h-5 text-${color}-default`} />
        </div>

        <div className="meeting__date__info">
          <p className="font-inter text-medium text-secondary-dark">
            {`You have a meeting ${title}`}
          </p>
          <p className={`text-base text-${color}-default`}>{wtih}</p>
        </div>
      </div>

      <div className="w-full border-b-0.25 border-secondary-200"></div>
    </div>
    */}
    </>
  );
};

export default MeetingDetails;
