import React from "react";

type ProjectsDetailsProps = {
  projectCount: number;
  description: string;
  backgroundColor?: string;
  textCountColor?: string;
  textDescColor?: string;
};

const projectsDetailsItem: React.FC<ProjectsDetailsProps> = ({
  projectCount,
  description,
  backgroundColor = "bg-green-400",
  textCountColor = "text-white-100",
  textDescColor = "text-white-100",
}) => {
  return (
    <div
      className={`w-[300px] h-[94px] ${backgroundColor} rounded-xl flex flex-col justify-around pl-3 py-2`}
    >
      <p
        className={`font-sans text-2xl font-semibold leading-9 tracking-wide text-left decoration-skip-ink ${textCountColor}`}
      >
        {projectCount}
      </p>
      <p
        className={`font-inter text-xl font-medium leading-[30px] tracking-wider text-left ${textDescColor}`}
      >
        {description}
      </p>
    </div>
  );
};

export default projectsDetailsItem;
