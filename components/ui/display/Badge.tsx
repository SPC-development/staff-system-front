"use client";
import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  statusColor?: string;
  newClasses: string;
}

const Badge: React.FC<BadgeProps> = ({
  children,
  statusColor,
  newClasses,
}) => {
  return (
    <span
      className={`${statusColor} ${newClasses} font-semibold rounded-default py-1 px-2`}
    >
      {children}
    </span>
  );
};

export default Badge;
