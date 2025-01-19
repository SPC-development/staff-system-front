'use client';

import { useRouter } from 'next/navigation';
import React from 'react';
import PageHeader from '@/components/ui/navigation/PageHeader';
import CardMd from '@/components/ui/display/CardMd';
import { PATHS, STATUS_COLORS } from '@/utils/constants';
import { H2 } from '@/components/ui/typography/Heading';
import ProjectCard from '@/components/ui/display/ProjectCard';
import ProgressBar from '@/components/ui/display/ProgressBar';
import { RECENT_PROJECTS } from '@/mock/RecentProjects';
import Link from 'next/link';

const Projects = () => {
  const router = useRouter();

  return (
    <>
      <PageHeader
        title="Projects"
        addBackButton={false}
        button={{
          children: 'New Project',
          handleClick: () => router.push(PATHS.PROJECTS.CREATE),
        }}
      />
      <div className="my-8 pt-3 pb-3 grid grid-cols-3 gap-12">
        <CardMd
          color="blue"
          variant="dark"
          title={'10'}
          description="Current Projects"
        />
        <CardMd variant="light" title={'10'} description="Current Projects" />
        <CardMd variant="dark" title={'10'} description="Current Projects" />
      </div>
      <H2 className="mb-10">Recent Projects</H2>
      <div className="grid grid-cols-2 gap-12">
        {RECENT_PROJECTS.map((project, index) => (
          <Link
            key={index}
            href={PATHS.PROJECTS.DETAILS.replace('[id]', project.id.toString())}
          >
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
          </Link>
        ))}
      </div>
    </>
  );
};

export default Projects;
