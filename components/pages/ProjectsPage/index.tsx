'use client';

import { useRouter } from 'next/navigation';
import React from 'react';
import PageHeader from '@/components/organisms/PageHeader';
import CardMd from '@/components/molecules/CardMd';
import { STATUS_PROGRESS_COLORS } from '@/utils/constants';
import { H2 } from '@/components/atoms/Heading';
import ProjectCard from '@/components/organisms/ProjectCard';
import ProgressBar from '@/components/atoms/ProgressBar';
import Link from 'next/link';
import { PROJECTS } from '@/mock/Projects';
import { getEmployees } from '@/utils/project.helpers';
import { PATHS, generateUrl } from '@/utils/router.helper';
import useAuth from '@/hooks/useAuth';

const ProjectsPage = () => {
  const router = useRouter();
  const { role } = useAuth();

  return (
    <>
      {role === 'owner' || role === 'pm' ? (
        <PageHeader
          title="Projects"
          addBackButton={false}
          button={{
            children: 'New Project',
            handleClick: () => router.push(PATHS.PROJECTS.CREATE),
          }}
        />
      ) : (
        <PageHeader title="Projects" addBackButton={false} />
      )}
      <div className="my-4 sm:my-8 pt-3 pb-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 lg:gap-12">
        <CardMd color="blue" variant="dark" title={'10'} description="Current Projects" />
        <CardMd variant="light" title={'10'} description="Current Projects" />
        <CardMd variant="dark" title={'10'} description="Current Projects" />
      </div>
      <H2 className="mb-6 sm:mb-10">Recent Projects</H2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-12">
        {PROJECTS.map((project, index) => (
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
    </>
  );
};

export default ProjectsPage;
