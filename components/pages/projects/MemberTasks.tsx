'use client';

import Badge from '@/components/ui/display/Badge';
import Card from '@/components/ui/display/Card';
import ProgressBar from '@/components/ui/display/ProgressBar';
import PageHeader from '@/components/ui/navigation/PageHeader';
import Text from '@/components/ui/typography/Text';
import Image from 'next/image';
import React from 'react';

interface TaskCardProps {
  title: string;
  startDate: string;
  endDate: string;
  state: 'COMPLETED' | 'IN PROGRESS' | 'NOT STARTED';
  deliveryDate?: string;
  attachments?: string[];
  notes?: string;
}

const TaskCard: React.FC<TaskCardProps> = ({ title, startDate, endDate, state, deliveryDate, attachments, notes }) => {
  const getStateColor = (state: string) => {
    switch (state) {
      case 'COMPLETED':
        return 'primary';
      case 'IN PROGRESS':
        return 'orange';
      default:
        return 'secondary';
    }
  };

  return (
    <Card className="p-6">
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <Text size="xl" weight="medium">
            {title}
          </Text>
          <div className="flex items-center gap-2">
            <Text size="base">{startDate}</Text>
            <Text size="base">-</Text>
            <Text size="base">{endDate}</Text>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <Text size="base">State</Text>
          <Badge textColor={getStateColor(state)} variant="light">
            {state}
          </Badge>
        </div>

        <div className="flex justify-between items-center">
          <Text size="base">Delivey Date</Text>
          <Text size="base">{deliveryDate || '-'}</Text>
        </div>

        <div className="flex flex-col gap-2">
          <Text size="base">Attachments</Text>
          {attachments &&
            attachments.map((attachment, index) => (
              <Text key={index} size="base" className="text-primary-default">
                {attachment}
              </Text>
            ))}
          {!attachments?.length && <Text size="base">-</Text>}
        </div>

        <div className="flex flex-col gap-2">
          <Text size="base" className="text-red-light">
            Your Notes
          </Text>
          <div className="bg-beige-default rounded-lg p-4">
            <Text size="base">{notes || 'Type Your Note'}</Text>
          </div>
        </div>
      </div>
    </Card>
  );
};

const MemberTasks = () => {
  const tasks: TaskCardProps[] = [
    {
      title: 'Sketch',
      startDate: '1 May',
      endDate: '5 May',
      state: 'COMPLETED',
      deliveryDate: '4 MAY',
      attachments: ['pdf/sdkd59458', 'pdf/sdkd59458'],
      notes: 'Nice Goob Ahmed You Start With Next Task',
    },
    {
      title: 'Sketch',
      startDate: '1 May',
      endDate: '5 May',
      state: 'IN PROGRESS',
      attachments: ['pdf/sdkd59458'],
    },
    {
      title: 'Sketch',
      startDate: '1 May',
      endDate: '5 May',
      state: 'NOT STARTED',
    },
    {
      title: 'Sketch',
      startDate: '1 May',
      endDate: '5 May',
      state: 'NOT STARTED',
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Front-End" addBackButton={true} />

      <div className="flex items-center gap-4 mt-4">
        <Image
          src="/images/users/avatar.jpeg"
          alt="Mohammed Eltawil"
          className="w-16 h-16 rounded-full object-cover"
          width={64}
          height={64}
        />
        <Text size="xl">Mohammed Eltawil</Text>
        <div className="flex items-center gap-2 ml-auto">
          <Text size="xl">1 May 2024</Text>
          <Text size="xl">-</Text>
          <Text size="xl">15 May 2024</Text>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <Text size="xl" weight="medium">
          Progress
        </Text>
        <Text size="xl">50%</Text>
      </div>

      <ProgressBar value={50} color="purple" />

      <div className="grid grid-cols-2 gap-6">
        {tasks.map((task, index) => (
          <TaskCard key={index} {...task} />
        ))}
      </div>
    </div>
  );
};

export default MemberTasks;
