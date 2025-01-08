"use client";
import React from "react";

interface RecentProgressCardProps {
  children: React.ReactNode;
  deadline: string;
  statusColor: string;
  projectStatusText: string;
  projectTitle: string;
  startDate: string;
  membersNums: number;
}

const RecentProgressCard: React.FC<RecentProgressCardProps> = ({
  children,
  deadline,
  statusColor,
  projectStatusText,
  projectTitle,
  startDate,
  membersNums,
}) => {
  return (
    <div className="bg-white-100 py-gap-31 px-5 rounded-xl shadow-[0px_2px_20px_0px_#00000012]">
      <header className="flex items-center justify-between gap-1">
        <p className="flex gap-1 text-14 font-normal text-secondary-100 uppercase">
          Deadline
          <span className="text-sub-sub-secondary-100">{deadline}</span>
        </p>
        <span
          className={`bg-blue-extra-light-20 ${statusColor} text-medium font-semibold rounded-default py-1 px-2`}
        >
          {projectStatusText}
        </span>
      </header>
      <h3 className="text-2xl font-bold text-dark-200 my-3">{projectTitle}</h3>
      <ul className="flex flex-col gap-3">
        <li className="flex items-center justify-between">
          <p className="text-sub-sub-gray-100 font-normal text-lg">Start Date</p>
          <span className="text-sub-sub-secondary-100 font-medium text-lg">
            {startDate}
          </span>
        </li>
        <li className="flex items-center justify-between">
          <p className="text-sub-sub-gray-100 font-normal text-lg">Members</p>
          <span className="text-sub-sub-secondary-100 font-medium text-lg">
            {membersNums} Members
          </span>
        </li>
      </ul>
      {children}
    </div>
  );
};

export default RecentProgressCard;
