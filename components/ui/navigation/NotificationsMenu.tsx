'use client';
import Image from 'next/image';
import { useState } from 'react';
// import bell from "@/public/employeesLayout/bell.svg";
import Link from 'next/link';
import { notifications } from '@/utils/constants';

const NotificationsMenu = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const invite = 'invite';
  return (
    <div className="relative">
      <button onClick={() => setIsOpen(!isOpen)}>
        {/* <Image src={bell} alt="" width={40} height={40} /> */}
      </button>
      {isOpen && (
        <div className="fixed right-1/3 w-1/3 mt-2 origin-top-right bg-lightest border border-gray-200 rounded-md shadow-lg ">
          <div className="flex justify-between items-center p-4">
            <h1 className="text-xl font-medium leading-7 ">Notifications</h1>
            <Link
              href="/notifications"
              className="text-blue-dark-20 text-xs leading-4"
              onClick={() => {
                setIsOpen(!isOpen);
              }}
            >
              See All
            </Link>
          </div>
          <div>
            <span className="p-4 my-2 text-secondary-100 ">Today</span>
            {notifications.map((notification) => (
              <div
                key={notification.id}
                style={
                  notification.isNew
                    ? { backgroundColor: '#EAF6FF' }
                    : { backgroundColor: '#F8F9FA' }
                }
              >
                <div className="flex items-start justify-evenly w-full p-4 gap-2">
                  <Image
                    src={'/employeesLayout/profile.svg'}
                    alt=""
                    width={32}
                    height={32}
                  />

                  <p className="text-xs text-secondary-100 leading-3">
                    <span className="text-black text-sm font-semibold">
                      {notification.userName}
                    </span>{' '}
                    invited you to the project{' '}
                    <span className="text-black text-sm font-semibold">
                      {notification.companyName}
                    </span>
                  </p>
                  <span className="text-[9px] text-sub-sub-gray-100">
                    {notification.time}
                  </span>
                </div>
                {notification.type === invite && (
                  <div className=" mx-2 flex space-x-2 flex-row-reverse pb-2">
                    <button className="text-white bg-blue-lighter  py-1 px-3 rounded-lg mx-8">
                      Accept
                    </button>
                    <button className="text-red-base mx-8">Reject</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
export default NotificationsMenu;
