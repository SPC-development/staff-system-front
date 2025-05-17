'use client';
import React from 'react';
import PageHeader from '@/components/ui/navigation/PageHeader';
import useDetails from './useDetails';
import Image from 'next/image';

import userImage from '@/public/images/users/avatar.jpeg';

const Details = () => {
  const { progress, userInfo, dateRange, tasks, updateTaskNote } = useDetails();

  return (
    <div className="w-full mx-auto p-4">
      <PageHeader title="Front-End" addBackButton />

      {/* User info and date range */}
      <div className="flex items-center mt-8 mb-10">
        <Image src={userImage} alt={userInfo.name} className="w-12 h-12 mr-5 rounded-full bg-gray-200" />
        <span className="text-gray-700 font-medium mr-auto">{userInfo.name}</span>
        <span className="">
          {dateRange.startDate} — {dateRange.endDate}
        </span>
      </div>

      {/* Progress bar */}
      <div className="mb-14">
        <div className="flex justify-between mb-2">
          <span className="text-2xl font-medium">Progress</span>
          <span className="text-2xl font-medium">{progress}%</span>
        </div>
        <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-purple-500" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      {/* Tasks grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tasks.map((task) => (
          <div key={task.id} className="border border-gray-200 rounded-lg p-5 bg-white">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-medium">{task.title}</h3>
              <div className="text-lg">
                {task.startDate} — {task.endDate}
              </div>
            </div>

            <div className="py-2">
              <div className="flex justify-between items-center">
                <span className="text-xl">State</span>
                <span
                  className={`text-lg ${
                    task.state === 'COMPLETED'
                      ? 'text-green-500'
                      : task.state === 'IN PROGRESS'
                        ? 'text-orange-500'
                        : 'text-gray-400'
                  }`}
                >
                  {task.state.replace('_', ' ')}
                </span>
              </div>
            </div>

            <div className="py-2">
              <div className="flex justify-between items-center">
                <span className="text-xl ">Delivery Date</span>
                <span className="text-lg ">{task.deliveryDate || '-'}</span>
              </div>
            </div>

            <div className="py-2">
              <div className="flex flex-col">
                <span className="text-xl mb-2">Attachments</span>
                <div className="flex flex-col gap-1">
                  {task.attachments.map((attachment, index) => (
                    <span key={index} className="text-lg p-2 rounded-md text-primary-default bg-gray-50">
                      {attachment}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2">
              <div className="flex flex-col">
                <span className="text-lg text-gray-400 mb-1">Your Notes</span>
                {task.notes ? (
                  <p className="text-lg p-2 bg-yellow-50 rounded">{task.notes}</p>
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
          </div>
        ))}
      </div>
    </div>
  );
};

export default Details;
