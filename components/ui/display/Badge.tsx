import React from "react";

type BadgeProps = {
  title: string;
  width: string;
  textColor: string;
  bgColor: string;
  size: string;
};

const Badge: React.FC<BadgeProps> = ({
  title,
  width,
  textColor,
  bgColor,
  size,
}) => {
  return (
    <div
      className={`w-${width} text-${textColor} rounded-[4px] ${bgColor} p-1 font-inter text-${size} font-medium leading-[14.52px] text-center`}
    >
      {title}
    </div>
  );
};

export default Badge;
