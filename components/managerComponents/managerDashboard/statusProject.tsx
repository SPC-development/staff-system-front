import React from "react";

type StatusProjectProps = {
  statusTitle: string;
  statusWidth: string;
  statusTextColor: string;
  statusBackground: string;
  statusSize: string;
};
const StatusProject: React.FC<StatusProjectProps> = ({
  statusTitle,
  statusWidth,
  statusTextColor,
  statusBackground,
  statusSize,
}) => {
  return (
    <div
      className={`w-${statusWidth} text-${statusTextColor} rounded-[4px] bg-${statusBackground} p-1 font-inter text-${statusSize} font-medium leading-[14.52px] text-center`}
    >
      {statusTitle}
    </div>
  );
};

export default StatusProject;
