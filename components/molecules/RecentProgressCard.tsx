"use client";
import React from "react";
import ContentWrapper from "../organism/ContentWrapper";
import ProjectStatusSpan from "../ui/display/Badge";
import TaskDetails from "./TasksDetails";

interface RecentProgressCardProps {
  children: React.ReactNode;
  deadline: string;
  statusColor: string;
  projectStatusText: string;
  projectTitle: string;
  startDate: string;
  membersNums: number;
  onClick?: () => void;
}

const RecentProgressCard: React.FC<RecentProgressCardProps> = ({
  children,
  deadline,
  statusColor,
  projectStatusText,
  projectTitle,
  startDate,
  membersNums,
  onClick,
}) => {
  const taskItems = [
    { label: "Start Date", value: startDate },
    { label: "Members", value: `${membersNums} Members` },
  ];

  return (
    <ContentWrapper
      className={"py-8 px-5 shadow-default cursor-pointer"}
      onClick={onClick}
    >
      <header className="flex items-center justify-between gap-1">
        <p className="flex gap-1 text-14 font-normal text-secondary-100 uppercase">
          Deadline
          <span className="text-sub-sub-secondary-100">{deadline}</span>
        </p>
        <ProjectStatusSpan statusColor={statusColor} newClasses="text-medium">
          {projectStatusText}
        </ProjectStatusSpan>
      </header>
      <h3 className="text-2xl font-bold text-[#212529] my-3">{projectTitle}</h3>
      <TaskDetails items={taskItems} />
      {children}
    </ContentWrapper>
  );
};

export default RecentProgressCard;
