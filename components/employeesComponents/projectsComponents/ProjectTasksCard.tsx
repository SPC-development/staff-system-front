import React from "react";
import ProjectTasksCardItem from "./projectTasksCardItem";
import Image from "next/image";
import MuniProfile from "@/public/images/muni-profile.png";
import ProgresImage from "@/public/images/progres.png";

const projectTasksCard = () => {
  return (
    <div className="w-[475px] h-[262px] rounded-lg bg-white shadow-md pt-[20px] pr-[21px] pb-[24px] pl-[21px] flex flex-col justify-between">
      <div className="deadline__statusl flex justify-between">
        <p className="uppercase font-inter text-zinc-600 text-[14px] font-normal leading-[16.94px]">
          <span className="text-neutral-400">DeaDline</span> 20 September
        </p>

        <div className="w-[92px] text-white-100 rounded-[4px] bg-emerald-400 px-[14px] pt-[4px] pb-[5px] text-white font-inter text-[12px] font-medium leading-[14.52px] text-center">
          completed
        </div>
      </div>

      <h3 className="font-inter text-2xl font-bold leading-7 text-left">
        website
      </h3>

      <ProjectTasksCardItem title="start date" value="10 May 2024" />

      <ProjectTasksCardItem title="project manager" value="Seba atallah" imageSrc={MuniProfile} />


      <ProjectTasksCardItem title="members" value="4 members" />

      <>
        <ProjectTasksCardItem title="tasks" value="5 tasks" />
        <Image src={ProgresImage} alt="Progres Image" />

      </>
    </div>
  );
};

export default projectTasksCard;
