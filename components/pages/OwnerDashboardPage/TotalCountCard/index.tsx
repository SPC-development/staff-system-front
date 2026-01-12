'use client';

import React from 'react';
import AvatarGroup from '../AvatarGroup';

interface TotalCountCardProps {
  title: string;
  count: number;
  change?: string;
}

export default function TotalCountCard({ title, count, change = '+2 Last Month' }: TotalCountCardProps) {
  return (
    <div className="bg-primary-dark p-6 rounded-3xl shadow-sm text-white hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-6">
        <p className="text-white/80 text-[11px] font-bold uppercase tracking-wide">{title}</p>
        <span className="text-white/80 text-[10px] font-bold cursor-pointer hover:underline">See All</span>
      </div>
      <p className="text-4xl font-bold mb-1">
        {count} <span className="text-xs font-normal opacity-70 ml-1">{change}</span>
      </p>
      <AvatarGroup />
    </div>
  );
}
