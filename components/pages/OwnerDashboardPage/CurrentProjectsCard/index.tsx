'use client';

import React from 'react';
import ProjectMiniRow from '../ProjectMiniRow';

export default function CurrentProjectsCard() {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border-l-[6px] border-primary-default hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <p className="text-[#A3AED0] text-[11px] font-bold uppercase tracking-wide">Currently Projects</p>
        <span className="text-primary-default text-[10px] font-bold cursor-pointer hover:underline">See All</span>
      </div>
      <ProjectMiniRow name="Law Website" days="10 Days Left" color="bg-purple-default" progress={65} />
      <ProjectMiniRow name="Law Website" days="5 Days Left" color="bg-orange-default" progress={80} />
    </div>
  );
}
