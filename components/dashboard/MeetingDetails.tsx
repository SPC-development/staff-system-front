import React from "react";
import Image, { StaticImageData } from "next/image";

type MeetingReminderProps = {
  meetTitle: string;
  meetWtih: string;
  meetWtihColor: string;
  meetImg: string | StaticImageData;
};

const MeetingDetails: React.FC<MeetingReminderProps> = ({
  meetTitle,
  meetWtih,
  meetWtihColor,
  meetImg,
}) => {
  return (
    <div className="flex flex-col pl-2 py-1">
      <div className=" flex items-center space-x-1 pl-3">
        <div className="w-fit">
          <Image src={meetImg} alt={"CalenderGreen"} />
        </div>
        <div className="meeting__date__info">
          <p className="font-inter text-medium text-secondary-800">
            {`You have a meeting ${meetTitle}`}
          </p>
          <p className={`text-base ${meetWtihColor}`}>{meetWtih}</p>
        </div>
      </div>
      <div className=" w-full border-b-0.25 border-secondary-200"></div>
    </div>
  );
};

export default MeetingDetails;
