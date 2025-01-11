import React from "react";
import MeetingDetails from "./MeetingDetails";
import MeetingReminderHeading from "./MeetingReminderHeading";
import { ColorsReminder } from "@/utils/types";
import { meetingsData } from "@/mock/MeetingsData";

const MeetingReminder: React.FC = () => {
  return (
    <div
      //h-[343px]
      // min-w-[300px]
      className={` w-[479px]  pt-4  rounded-2xxl bg-white-100 shadow-2xl`}
    >
      <MeetingReminderHeading />

      <div>
        {meetingsData.map(({ meetTitle, meetWtih, reminderColor }, index) => (
          <MeetingDetails
            key={index}
            meetTitle={meetTitle}
            meetWtih={meetWtih}
            reminderColor={reminderColor}
          />
        ))}
      </div>
    </div>
  );
};

export default MeetingReminder;
