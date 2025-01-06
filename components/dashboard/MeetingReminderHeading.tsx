import React from "react";
import Image from "next/image";
import BellAlert from "@/public/images/bell-alert.png";

const MeetingReminderHeading = () => {
  return (
    <div className="w-full flex items-center justify-between pl-5 pr-6">
      <h3 className="text-secondary-900 font-inter text-18 font-bold  ">
        Meeting Reminder
      </h3>
      <Image src={BellAlert} alt={"BellAlert"} />
    </div>
  );
};

export default MeetingReminderHeading;
