'use client';

import React, { ReactNode } from 'react';
import PageHeader from '@/components/ui/navigation/PageHeader';
import Badge from '@/components/ui/display/Badge';
import ProgressBar from '@/components/ui/display/ProgressBar';
import DynamicTabs from '@/components/ui/navigation/Tabs';
import { H1 } from '@/components/ui/typography/Heading';
import { STATUS_COLORS } from '@/utils/constants';
import Text from '@/components/ui/typography/Text';
import ProjectTasks from './tasks/projectTasks';

const ProjectDetails = () => {
  const Detail = () => {
    const DetailItem: React.FC<{ title: string; value: ReactNode }> = ({
      title,
      value,
    }) => (
      <div className="flex gap-1 text-xl">
        <p className="font-medium">{title}:</p>
        <p className="text-secondary-default">{value}</p>
      </div>
    );

    return (
      <section className="flex flex-col gap-5">
        <header className="flex items-center gap-gap-4">
          <H1 className="text-3xl">Law Website</H1>
          <Badge
            variant="default"
            textColor="white"
            bgColor={STATUS_COLORS['in_progress']}
            className="h-9 text-xl"
          >
            In progress
          </Badge>
        </header>
        <Text
          size="lg"
          className="text-secondary-default bg-primary-light p-3 rounded-lg"
        >
          note from project manager dolor sit amet consectetur. Rhoncus
          pellentesque mi sed nisi sagittis. Porttitor fames commodo neque
          suspendisse. Quis proin at in congue magna. Quisque sit sed donec diam
          ut nunc tellus. Ornare ornare lacus non eu ligula sit suspendisse a.
          Suspendisse mauris magna auctor volutpat duis lectus nullam amet.
          Morbi quam nulla urna pellentesque.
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
            25%
          </Text>
        </div>
        <ProgressBar value={25} color={STATUS_COLORS['in_progress']} />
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
            { label: 'My Tasks', content: <ProjectTasks /> },
          ]}
        />
      </div>
    </div>
  );
};

export default ProjectDetails;
