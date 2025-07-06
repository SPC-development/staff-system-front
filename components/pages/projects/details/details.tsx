'use client';
import React from 'react';
import PageHeader from '@/components/ui/navigation/PageHeader';
import useDetails from './useDetails';
import Image from 'next/image';
import Link from 'next/link';

import userImage from '@/public/images/users/avatar.jpeg';

import ProgressBar from '@/components/ui/display/ProgressBar';
import Card from '@/components/ui/display/Card';
import { H3 } from '@/components/ui/typography/Heading';
import Text from '@/components/ui/typography/Text';
import DateRange from '@/components/ui/display/DateRange';

const Details = () => {
  const { progress, userInfo, dateRange, tasks, updateTaskNote, taskType } = useDetails();

  return (
    <div className="w-full mx-auto p-4">
      <PageHeader title={taskType} addBackButton />

      {/* User info and date range */}
      <div className="flex items-center mt-8 mb-10">
        <Image src={userImage} alt={userInfo.name} className="w-12 h-12 mr-5 rounded-full bg-gray-200" />
        <span className="text-gray-700 font-medium mr-auto">{userInfo.name}</span>
        <span className="">
          <DateRange startDate={dateRange.startDate} endDate={dateRange.endDate} />
        </span>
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
          <Card key={task.id} className="border border-gray-200 rounded-lg p-5 bg-white shadow-md w-full">
            <div className="flex justify-between items-center mb-2">
              <H3>{task.title}</H3>
              <Text size="lg">
                {task.startDate} — {task.endDate}
              </Text>
            </div>

            <div className="py-2">
              <div className="flex justify-between items-center">
                <Text size="lg">State</Text>
                <Text
                  size="lg"
                  className={`${
                    task.state === 'COMPLETED'
                      ? 'text-green-500'
                      : task.state === 'IN PROGRESS'
                        ? 'text-orange-500'
                        : 'text-gray-400'
                  }`}
                >
                  {task.state.replace('_', ' ')}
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
                  {task.attachments.map((attachment, index) => (
                    <Link
                      key={index}
                      href={`/attachment/${attachment}`}
                      className="text-lg p-2 rounded-md text-primary-default bg-gray-50 underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {attachment}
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
    </div>
  );
};

export default Details;
