import React from "react";

type BadgeProps = {
  statusTitle: string;
  statusWidth: string;
  statusTextColor: string;
  statusBackground: string;
  statusSize: string;
};

const Badge: React.FC<BadgeProps> = ({
  statusTitle,
  statusWidth,
  statusTextColor,
  statusBackground,
  statusSize,
}) => {
  return (
    <div
      className={`w-${statusWidth} text-${statusTextColor} rounded-[4px] ${statusBackground} p-1 font-inter text-${statusSize} font-medium leading-[14.52px] text-center`}
    >
      {statusTitle}
    </div>
  );
};

export default Badge;
