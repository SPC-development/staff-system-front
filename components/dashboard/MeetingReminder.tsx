import React from "react";
import MeetingDetails from "./MeetingDetails";
import CalenderGreen from "@/public/images/calender-green.png";
import CalenderOrange from "@/public/images/calender-orange.png";
import CalenderBlue from "@/public/images/calender-blue.png";
import CalenderRed from "@/public/images/calender-red.png";
import MeetingReminderHeading from "./MeetingReminderHeading";
import IconButton from "../ui/buttons/IconButton";

const MeetingReminder = () => {
  return (
    <div>
      <div
        className={`w-[479px] h-[343px] rounded-2xxl bg-white-100 shadow-2xl`}
      >
        <MeetingReminderHeading />

        <MeetingDetails
          meetTitle={"today at 5pm"}
          meetWtih={"owner meeting"}
          meetWtihColor={"text-success-400"}
          meetImg={CalenderGreen}
        />
        <MeetingDetails
          meetTitle={"today at 5pm"}
          meetWtih={"owner meeting"}
          meetWtihColor={"text-orange-100"}
          meetImg={CalenderOrange}
        />
        <MeetingDetails
          meetTitle={"today at 5pm"}
          meetWtih={"owner meeting"}
          meetWtihColor={"text-primary-800"}
          meetImg={CalenderBlue}
        />
        <MeetingDetails
          meetTitle={"today at 5pm"}
          meetWtih={"owner meeting"}
          meetWtihColor={"text-danger-500"}
          meetImg={CalenderRed}
        />


        {/* <IconButton  /> */}


      </div>
    </div>
  );
};

export default MeetingReminder;
