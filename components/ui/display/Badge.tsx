"use client";
import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  statusColor?: string;
  className: string;
}

const Badge: React.FC<BadgeProps> = ({ children, statusColor, className }) => {
  return (
    <span
      className={`${statusColor} ${className} font-semibold rounded-default py-1 px-2`}
    >
      {children}
    </span>
  );
};

export default Badge;
