import React from "react";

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
      

      <div className="flex justify-between">
        <p className="font-sans text-text-[14px] font-normal leading-[21px] tracking-[-0.01em] text-left text-neutral-400">
          start date
        </p>
        <p className="font-sans text-[14px] font-medium leading-[21px] tracking-[-0.01em]">
          10 May 2024
        </p>
      </div>
      <div className="flex justify-between">
        <p className="font-sans text-text-[14px] font-normal leading-[21px] tracking-[-0.01em] text-left text-neutral-400">
          project manager
        </p>
        <p className="font-sans text-[14px] font-medium leading-[21px] tracking-[-0.01em]">
          Seba atallah
        </p>
      </div>
      <div className="flex justify-between">
        <p className="font-sans text-text-[14px] font-normal leading-[21px] tracking-[-0.01em] text-left text-neutral-400">
          members
        </p>
        <p className="font-sans text-[14px] font-medium leading-[21px] tracking-[-0.01em]">
          4 members
        </p>
      </div>
      <div className="flex justify-between">
        <p className="font-sans text-[14px] font-normal leading-[21px] tracking-[-0.01em] text-left text-neutral-400">
          project progress
        </p>
        <p className="font-sans text-[14px] font-medium leading-[21px] tracking-[-0.01em]">
          100%
        </p>
      </div>
    </div>
  );
};

export default projectTasksCard;
