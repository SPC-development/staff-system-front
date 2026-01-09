'use client';

import React from 'react';
import PageHeader from '@/components/ui/navigation/PageHeader';
import Link from 'next/link';

import ProgressBar from '@/components/ui/display/ProgressBar';
import Card from '@/components/ui/display/Card';
import { H3 } from '@/components/ui/typography/Heading';
import Text from '@/components/ui/typography/Text';
import DateRange from '@/components/ui/display/DateRange';
import CardUser from '@/components/ui/display/CardUser';
import { STATUS_PROJECT_COLORS } from '@/utils/constants';
import useProjectEmployee from '@/hooks/useProjectEmployee';

const ProjectEmployee = () => {
  const { progress, dateRange, tasks, updateTaskNote, taskType } = useProjectEmployee();

  return (
    <>
      <PageHeader title={taskType} addBackButton />

      {/* User info and date range */}
      <div className="flex justify-between items-center mt-8 mb-10">
        <CardUser avatar="/images/users/avatar.jpeg" firstname="Mohammed" lastname="Altaweel" />
        <DateRange startDate={dateRange.startDate} endDate={dateRange.endDate} />
      </div>

      {/* Progress bar */}
      <div className="mb-14">
        <div className="flex justify-between mb-3">
          <Text size="2xl" weight="medium">
            Progress
          </Text>
          <Text size="2xl" weight="medium">
            {progress}%
          </Text>
        </div>
        <ProgressBar color="primary" value={progress} />
      </div>

      {/* Tasks grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tasks.map((task) => (
          <Card key={task.id} color="white" borderColor="gray" className="shadow-md">
            <div className="flex justify-between items-center mb-2">
              <H3>{task.name}</H3>
              <Text size="lg">
                {task.startDate} — {task.endDate}
              </Text>
            </div>

            <div className="py-2">
              <div className="flex justify-between items-center">
                <Text size="lg">State</Text>
                <Text
                  size="lg"
                  className={`text-${STATUS_PROJECT_COLORS[task.status ? task.status : 'primary']}-default`}
                >
                  {task.status}
                </Text>
              </div>
            </div>

            <div className="py-2">
              <div className="flex justify-between items-center">
                <Text size="lg">Delivery Date</Text>
                <Text size="lg">{task.deliveryDate || '-'}</Text>
              </div>
            </div>

            <div className="py-2">
              <div className="flex flex-col">
                <Text size="lg" className="mb-2">
                  Attachments
                </Text>
                <div className="flex flex-col gap-1">
                  {task.attachments &&
                    task.attachments.map((attachment, index) => (
                      <Link key={index} href={`/attachment/${attachment}`} target="_blank" rel="noopener noreferrer">
                        <Text size="lg" className="bg-gray-50 text-primary-default p-1 rounded-md">
                          {attachment}
                        </Text>
                      </Link>
                    ))}
                </div>
              </div>
            </div>

            <div className="pt-2">
              <div className="flex flex-col">
                <Text size="lg" className="mb-2 text-red-500">
                  Your Notes
                </Text>
                {task.notes ? (
                  <Text size="lg" className="p-2 text-black bg-yellow-50 rounded">
                    {task.notes}
                  </Text>
                ) : (
                  <input
                    type="text"
                    placeholder="Type Your Note"
                    className="text-lg p-2 bg-yellow-50 rounded border-none focus:ring-0 placeholder-gray-400"
                    value={task.notes || ''}
                    onChange={(e) => updateTaskNote(task.id, e.target.value)}
                  />
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
};

export default ProjectEmployee;
