"use client";
import React from "react";

interface ProjectSummaryCardsProps {
  cardBgColor: string;
  cardTextColor: string;
  projectsNumber: number;
  projectsType: string;
}

const ProjectSummaryCards: React.FC<ProjectSummaryCardsProps> = ({
  cardBgColor,
  cardTextColor,
  projectsNumber,
  projectsType,
}) => {
  return (
    <div className={`${cardBgColor} py-[10px] px-[12px] rounded-xl`}>
      <span className={`${cardTextColor} text-3xl font-semibold`}>
        {projectsNumber}
      </span>
      <p className="text-gray-600 text-2xl pt-2 font-medium">{projectsType}</p>
    </div>
  );
};

export default ProjectSummaryCards;
