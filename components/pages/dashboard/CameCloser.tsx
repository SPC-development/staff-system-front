import React from 'react';
import { PROJECTS } from '@/mock/Projects';
import ProjectCard from '@/components/ui/display/ProjectCard';
import { STATUS_PROGRESS_COLORS } from '@/utils/constants';
import ProgressBar from '@/components/ui/display/ProgressBar';
import { getEmployees } from '@/utils/project.helpers';
import Link from 'next/link';
import { generateUrl, PATHS } from '@/utils/router.helper';

const CameCloser = () => {
  return (
    <div className=" flex flex-col gap-y-gap-14 ">
      {PROJECTS.slice(0, 3).map((project, index) => (
        <Link key={index} href={generateUrl(PATHS.PROJECTS.DETAILS, { id: project.id.toString() })}>
          <ProjectCard
            key={project.id}
            deadline={project.deadline}
            title={project.title}
            status={project.status}
            startedAt={project.startDate}
            membersCount={getEmployees(project).length}
            percentage={project.percentageProgress}
          >
            <ProgressBar color={STATUS_PROGRESS_COLORS[project.status]} value={project.percentageProgress} />
          </ProjectCard>
        </Link>
      ))}
    </div>
  );
};

export default CameCloser;
