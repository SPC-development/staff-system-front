import React from "react";
import NotificationsActiveOutlinedIcon from "@mui/icons-material/NotificationsActiveOutlined";


const MeetingReminderHeading = () => {
  return (
    <div className="w-full flex items-center justify-between pl-5 pr-6">
      <h3 className="text-secondary-900 font-inter text-18 font-bold  ">
        Meeting Reminder
      </h3>
      <NotificationsActiveOutlinedIcon className="text-orange-default" />
    </div>
  );
};

export default MeetingReminderHeading;
