'use client';
import Image from 'next/image';
import { useState } from 'react';
import Link from 'next/link';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { Badge } from '@mui/material';
import { notifications } from '@/mock/notifications';
import './NotificationsMenu.css';

const NotificationsMenu = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const invite = 'invite';
  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-primary-light w-10 h-10 rounded-lg p-2 flex items-center justify-center"
        style={{ backgroundColor: 'hsl(220, 40%, 90%' }}
      >
        {/* 
          📌 What does this code do?
            - The `Badge` component adds a red dot (or a number) on top of the notification icon.
            - `badgeContent={notificationCount > 0 ? notificationCount : null}`:
            - Displays the number of notifications if `notificationCount > 0`.
            - Shows only a red dot if there are notifications but no specific count.
            - `variant="dot"` ensures a small red dot appears when `notificationCount === 0`.
            - `color="error"` makes the badge red.
            - The badge overlaps the icon to keep the UI clean.
          🎯 Result:
            - If there are new notifications, a red dot or the notification count appears.
            - If there are no notifications, the icon remains without a badge. 
        */}
        <Badge
          // badgeContent={notificationCount > 0 ? notificationCount : null}
          color="error"
          overlap="circular"
          variant="dot"
          // variant={notificationCount > 0 ? 'standard' : 'dot'}
        >
          <NotificationsIcon fontSize="medium" className="text-blue-dark" />
          {/* <Image src={bell} alt="" width={40} height={40} /> */}
        </Badge>
      </button>
      {isOpen && (
        <div
          className="main__menu cursor-default absolute top-12 w-[450px] mt-2 origin-top-right bg-lightest border
        border-gray-200 rounded-xl shadow-lg bg-white-default h-[428px] overflow-y-auto z-50"
        >
          <div className="flex justify-between items-center p-4">
            <h1 className="text-2xl font-medium leading-7 ">Notifications</h1>
            <Link
              href="/notifications"
              className="text-primary-default text-lg font-normal leading-4"
              onClick={() => {
                setIsOpen(!isOpen);
              }}
            >
              See All
            </Link>
          </div>
          <div>
            <span className="block px-4 py-2 text-secondary-default">Today</span>
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`px-4 py-3 rounded-xl mb-3 ${notification.isNew ? 'bg-primary-light' : 'bg-secondary-light'}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {/* <Image src={notification.image} alt="portfolio" width={32} height={32} className="rounded-full" /> */}
                    <Image
                      src="/images/users/avatar.jpeg"
                      alt="portfolio"
                      width={32}
                      height={32}
                      className="rounded-full"
                    />
                    <p className="text-lg text-secondary-100 leading-4">
                      <span className="text-black font-semibold">{notification.userName}</span> invited you to the
                      project <span className="text-black font-semibold">{notification.companyName}</span>
                    </p>
                  </div>
                  <span className="text-[9px] text-secondary-default whitespace-nowrap flex-shrink-0">
                    {notification.time}
                  </span>
                </div>
                {notification.type === invite && (
                  <div className="flex space-x-2 flex-row-reverse gap-6 mt-2">
                    <button className="text-white-default bg-primary-dark py-1 px-3 rounded-lg font-medium">
                      Accept
                    </button>
                    <button className="text-red-light font-normal">Reject</button>
                  </div>
                )}
              </div>
              // <div
              //   key={notification.id}
              //   style={notification.isNew ? { backgroundColor: '#EAF6FF' } : { backgroundColor: '#F8F9FA' }}
              // >
              //   <div className="flex items-start justify-evenly w-full p-4 gap-2">
              //     <Image src={'/employeesLayout/profile.svg'} alt="" width={32} height={32} />

              //     <p className="text-xs text-secondary-100 leading-3">
              //       <span className="text-black text-sm font-semibold">{notification.userName}</span> invited you to the
              //       project <span className="text-black text-sm font-semibold">{notification.companyName}</span>
              //     </p>
              //     <span className="text-[9px] text-sub-sub-gray-100">{notification.time}</span>
              //   </div>
              //   {notification.type === invite && (
              //     <div className=" mx-2 flex space-x-2 flex-row-reverse pb-2">
              //       <button className="text-white bg-blue-lighter  py-1 px-3 rounded-lg mx-8">Accept</button>
              //       <button className="text-red-base mx-8">Reject</button>
              //     </div>
              //   )}
              // </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
export default NotificationsMenu;
