'use client';

import React from 'react';
import Image from 'next/image';

interface NotificationCardProps {
  id: number;
  userName: string;
  companyName: string;
  time: string;
  image: string;
  isNew: boolean;
  isRead?: boolean;
  type: string;
}

const NotificationCard: React.FC<NotificationCardProps> = ({ userName, companyName, time, image, isNew, type }) => {
  const invite = 'invite';

  return (
    <div className={`px-4 py-3 rounded-xl mb-3 ${isNew ? 'bg-primary-light' : 'bg-secondary-light'}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <Image src={image} alt="portfolio" width={32} height={32} className="rounded-full" />
          <p className="text-lg text-secondary-100 leading-4">
            <span className="text-black font-semibold">{userName}</span> invited you to the project{' '}
            <span className="text-black font-semibold">{companyName}</span>
          </p>
        </div>
        <span className="text-[9px] text-secondary-default whitespace-nowrap flex-shrink-0">{time}</span>
      </div>
      {type === invite && (
        <div className="flex space-x-2 flex-row-reverse gap-6 mt-2">
          <button className="text-white-default bg-primary-dark py-1 px-3 rounded-lg font-medium">Accept</button>
          <button className="text-red-light font-normal">Reject</button>
        </div>
      )}
    </div>
  );
};

export default NotificationCard;
