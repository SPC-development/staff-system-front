import React from "react";
import { RECENT_PROJECTS } from "@/mock/RecentProjects";
import ProjectCard from "@/components/ui/display/ProjectCard";
import { STATUS_COLORS } from "@/utils/constants";
import ProgressBar from "@/components/ui/display/ProgressBar";

const CameCloser = () => {
  return (
    <div className=" flex flex-col gap-y-gap-14 ">
      {RECENT_PROJECTS.slice(0,3).map((project) => (
          <ProjectCard
            key={project.id}
            deadline={project.deadline}
            title={project.projectTitle}
            status={project.projectStatus}
            startedAt={project.startDate}
            membersCount={project.members}
            percentage={project.percentage}
          >
            <ProgressBar
                color={STATUS_COLORS[project.projectStatus]}
                value={project.percentage}
              />
          </ProjectCard>
        )
      )}
    </div>
  );
};

export default CameCloser;