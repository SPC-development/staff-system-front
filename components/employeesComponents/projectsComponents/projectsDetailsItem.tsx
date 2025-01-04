import React from "react";

interface ProjectsDetailsProps {
  projectCount: number;
  description: string;
  textColor?: string; 
}

const projectsDetailsItem: React.FC<ProjectsDetailsProps> = ({ 
  projectCount, 
  description, 
  textColor = "text-white"
}) => {
  return (
    <div>
      <div 
        className={`w-[300px] h-[94px] rounded-xl flex flex-col justify-around pl-3 py-2 ${textColor} bg-[#46858533]`}
      >
        <p className="font-sans text-2xl font-semibold leading-9 tracking-wide text-left decoration-skip-ink">
          {projectCount}
        </p>
        <p className="font-inter text-xl font-medium leading-[30px] tracking-wider text-left">
          {description}
        </p>
      </div>
    </div>
  );
};

export default projectsDetailsItem;
