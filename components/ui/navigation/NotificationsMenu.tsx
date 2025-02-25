'use client';
import { useState } from 'react';
import Link from 'next/link';
import { notifications } from '@/utils/constants';
import NotificationCard from '../display/NotificationCard';

const NotificationsMenu = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div className="relative">
      <button onClick={() => setIsOpen(!isOpen)}>{/* <Image src={bell} alt="" width={40} height={40} /> */}</button>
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
            <span className="p-4 my-2 text-secondary-100">Today</span>
            {notifications.map((notification) => (
              <NotificationCard
                key={notification.id}
                id={notification.id}
                userName={notification.userName}
                companyName={notification.companyName}
                time={notification.time}
                image={notification.image}
                isNew={notification.isNew}
                type={notification.type}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
export default NotificationsMenu;
