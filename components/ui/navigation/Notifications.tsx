'use client';
import Image from 'next/image';
import React, { useState } from 'react';
import back from '../../../public/back.png';
import { notifications } from '@/utils/constants';

const Notifications = () => {
  const [selected, setSelected] = useState<string>('All');
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const filteredNotifications =
    selected === 'All'
      ? notifications
      : notifications.filter((notification) => !notification.isRead);

  return (
    <div className="p-6">
      {/* Header Section */}
      <div className="flex items-center gap-4">
        <Image
          src={back}
          alt="Go back"
          width={32}
          height={32}
          onClick={() => window.history.back()}
          className="cursor-pointer"
          aria-label="Go back"
        />
        <h1 className="text-2xl font-semibold">Notifications</h1>
      </div>

      {/* Tabs Section */}
      <div className="flex gap-4 mt-12 font-medium text-xl tracking-wide">
        {['All', 'Unread'].map((type) => (
          <button
            key={type}
            onClick={() => setSelected(type)}
            className={`border-b-2 ${
              selected === type
                ? 'text-blue-dark-20 border-b-blue-dark-20'
                : 'text-sub-sub-gray-100 border-b-sub-sub-gray-100'
            }`}
          >
            {type === 'Unread' ? `Unread (${unreadCount})` : type}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="mt-6">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`rounded-lg my-2 w-3/4 p-4 ${
                notification.isNew ? 'bg-darkest-20' : 'bg-lightest'
              }`}
            >
              <div className="flex items-start gap-2">
                <Image
                  src={'/employeesLayout/profile.svg'}
                  alt="User profile"
                  width={32}
                  height={32}
                />
                <div className="text-xs text-secondary-100 leading-3">
                  <p>
                    <span className="text-black text-sm font-semibold">
                      {notification.userName}
                    </span>{' '}
                    invited you to the project{' '}
                    <span className="text-black text-sm font-semibold">
                      {notification.companyName}
                    </span>
                  </p>
                  <span className="text-[9px] text-sub-sub-gray-100 mt-0.5">
                    {notification.time}
                  </span>
                </div>
              </div>
              {notification.type === 'invite' && (
                <div className="flex justify-end gap-2 mt-2">
                  <button className="text-white bg-blue-lighter py-1 px-3 rounded-lg">
                    Accept
                  </button>
                  <button className="text-red-base">Reject</button>
                </div>
              )}
            </div>
          ))
        ) : (
          <p className="text-secondary-100">No notifications to show.</p>
        )}
      </div>
    </div>
  );
};

export default Notifications;
