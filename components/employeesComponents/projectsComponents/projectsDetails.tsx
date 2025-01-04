import React from "react";
import ProjectsDetailsItem from "./projectsDetailsItem";

const ProjectsDetails = () => {
  return (
    <div className="flex flex-row gap-12">
      <ProjectsDetailsItem 
      projectCount={29} description="current projects" />
      <ProjectsDetailsItem
        projectCount={29}
        description="completed projects"
        backgroundColor="bg-green-200"
        textCountColor="text-black-100"
        textDescColor="text-gray-300"
      />
      <ProjectsDetailsItem
        projectCount={29}
        description="all projects"
        backgroundColor="bg-green-200"
        textCountColor="text-black-100"
        textDescColor="text-gray-300"
      />
    </div>
  );
};

export default ProjectsDetails;
