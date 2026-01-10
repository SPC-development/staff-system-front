'use client';

import React from 'react';

interface ProjectMiniRowProps {
  name: string;
  days: string;
  color: string;
  progress: number;
}

export default function ProjectMiniRow({ name, days, color, progress }: ProjectMiniRowProps) {
  return (
    <div className="mb-5 last:mb-0">
      <div className="flex justify-between items-center mb-2 font-bold">
        <p className="text-[11px] text-dark-default">{name}</p>
        <p className="text-[9px] text-[#A3AED0]">{days}</p>
      </div>
      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden shadow-inner">
        <div className={`h-full ${color} shadow-sm`} style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
