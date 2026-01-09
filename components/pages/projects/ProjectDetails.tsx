'use client';

import React, { ReactNode } from 'react';
import PageHeader from '@/components/ui/navigation/PageHeader';
import Badge from '@/components/ui/display/Badge';
import ProgressBar from '@/components/ui/display/ProgressBar';
import DynamicTabs from '@/components/ui/navigation/Tabs';
import { H1 } from '@/components/ui/typography/Heading';
import { STATUS_PROGRESS_COLORS, STATUS_PROJECT_COLORS } from '@/utils/constants';
import Text from '@/components/ui/typography/Text';
import TaskCard from '@/components/ui/display/TaskCard';
import { PROJECTS } from '@/mock/Projects';

interface IProjectDetailsProps {
  id: string;
}

const ProjectDetails = ({ id }: IProjectDetailsProps) => {
  const project = PROJECTS.find((project) => project.id === id);

  if (project) {
    const Detail = () => {
      const DetailItem: React.FC<{ title: string; value: ReactNode }> = ({ title, value }) => (
        <div className="flex gap-1 text-xl">
          <p className="font-medium">{title}:</p>
          <p className="text-secondary-default">{value}</p>
        </div>
      );

      return (
        <section className="flex flex-col gap-5">
          <header className="flex items-center gap-gap-4">
            <H1 className="text-3xl">{project.title}</H1>
            <Badge
              variant="default"
              textColor="white"
              bgColor={STATUS_PROJECT_COLORS[project.status]}
              className="h-9 text-xl"
            >
              {project.status}
            </Badge>
          </header>
          <Text size="lg" className="text-secondary-default bg-primary-light p-3 rounded-lg">
            note from project manager dolor sit amet consectetur. Rhoncus pellentesque mi sed nisi sagittis. Porttitor
            fames commodo neque suspendisse. Quis proin at in congue magna. Quisque sit sed donec diam ut nunc tellus.
            Ornare ornare lacus non eu ligula sit suspendisse a. Suspendisse mauris magna auctor volutpat duis lectus
            nullam amet. Morbi quam nulla urna pellentesque.
          </Text>
          <div className="grid grid-cols-2 gap-x-8 gap-y-4">
            <DetailItem title="Members" value="4 members" />
            <DetailItem title="Start Date" value="10 May 2024" />
            <DetailItem title="Project Manager" value="Omar Khaled" />
            <DetailItem title="End Date" value="10 Septembre 2024" />
            <DetailItem title="Project Budget" value="1000$" />
            <Text size="xl" className="text-red-light">
              20 Days Left
            </Text>
          </div>
          <div className="flex flex-row justify-between">
            <Text size="xl" weight="medium">
              Project Progress
            </Text>
            <Text size="xl" weight="medium">
              {project.percentageProgress}%
            </Text>
          </div>
          <ProgressBar value={project.percentageProgress} color={STATUS_PROGRESS_COLORS[project.status]} />
        </section>
      );
    };

    const Tasks = () => {
      return (
        <section className="flex flex-col gap-20">
          <header className="flex items-center justify-between">
            <H1 className="text-primary-dark font-semibold">UIUX Design</H1>
            <div className="flex flex-row items-center gap-3">
              <Badge textColor="dark">{project.startDate}</Badge>
              <span className="text-primary-default text-3xl font-semibold">-</span>
              <Badge textColor="dark">{project.deadline}</Badge>
            </div>
          </header>
          <div className="grid grid-cols-4 gap-12">
            {project.tasks.map((task) => (
              <TaskCard key={task.id} {...task} />
            ))}
          </div>
          <div>
            <div className="flex flex-row justify-between mb-2">
              <Text size="xl" weight="medium" className="text-primary-dark">
                your progress
              </Text>
              <Text size="xl" weight="medium" className="text-primary-dark">
                65%
              </Text>
            </div>
            <ProgressBar value={65} color={STATUS_PROGRESS_COLORS['completed']} />
          </div>
        </section>
      );
    };

    return (
      <div>
        <PageHeader title={'Project Progress'} addBackButton={true} />
        <div className="mt-10">
          <DynamicTabs
            tabs={[
              { label: 'Project Details', content: <Detail /> },
              { label: 'My Tasks', content: <Tasks /> },
            ]}
          />
        </div>
      </div>
    );
  } else {
    return <h2>No project</h2>;
  }
};

export default ProjectDetails;
