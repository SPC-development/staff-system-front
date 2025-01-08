"use client";
import React from "react";

interface ProjectStatusSpanProps {
  children: React.ReactNode;
  statusColor?: string;
  newClasses: string;
}

const ProjectStatusSpan: React.FC<ProjectStatusSpanProps> = ({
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

export default ProjectStatusSpan;
