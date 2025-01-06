import React from "react";
import CameCloserProjectsCardItem from "./cameCloserProjectsCardItem";
import HeaddinProjectsCard from "./headdinProjectsCard";
import Image from "next/image";
import ImageProg from "@/public/images/prog.png";
import StatusProject from "./statusProject";
import ButtonProjectsCard from "./buttonProjectsCard";
import Button from "../ui/buttons/button";

type CameCloserProjectsCardProps = {
  title: string;
  deadline: string;
  startDate: string;
  members: string;

  progress: {
    title: string;
    value: string;
    colorVal: string;
    textWeig: string
  };

  status: {
    title: string;
    width: string;
    textColor: string;
    bgColor: string;
    size: string;
  };

  butnIno: {
    btnTitle: string;
    btnWidth: string;
    btnBg: string;
    btnTextColor: string;
  };
};

const CameCloserProjectsCard: React.FC<CameCloserProjectsCardProps> = ({
  title,
  deadline,
  startDate,
  members,
  progress,
  status,
  butnIno,
}) => {
  return (
    <div className="w-[236px] h-[250px] rounded-xl bg-white-100 shadow-md py-3 px-2 flex flex-col justify-between">
      <HeaddinProjectsCard title={title} />

      <div className="flex justify-between items-center">
        <p className="capital font-inter text-secondary-500 text-base font-normal leading-[16.94px]">
          <span className="text-secondary-200">DeaDline</span> {deadline}
        </p>

        <StatusProject
          statusTitle={status.title}
          statusWidth={status.width}
          statusTextColor={status.textColor}
          statusBackground={status.bgColor}
          statusSize={status.size}
        />
      </div>

      <CameCloserProjectsCardItem title="Start date" value={startDate} />
      <CameCloserProjectsCardItem title="Members" value={members} />

      <>
        <CameCloserProjectsCardItem
          title={progress.title}
          value={progress.value}
          colorValue={progress.colorVal}
          textWeight={progress.textWeig}
        />
        <Image src={ImageProg} alt="ImageProg" />
      </>

      <Button
        btnTitle={butnIno.btnTitle}
        btnWidth={butnIno.btnWidth}
        btnBg={butnIno.btnBg}
        btnTextColor={butnIno.btnTextColor}
      />
    </div>
  );
};

export default CameCloserProjectsCard;
