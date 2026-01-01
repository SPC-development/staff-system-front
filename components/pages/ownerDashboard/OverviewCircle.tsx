'use client';

import React from 'react';
import Text from '@/components/ui/typography/Text';
import LegendItem from './LegendItem';
export default function OverviewCircle() {
  return (
    <div className="xl:col-span-4 bg-[#CAE6FF59] p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center hover:shadow-md transition-shadow">
      <Text className="font-bold self-start mb-10 text-xl text-dark-default">Overview</Text>

      <div className="relative w-48 h-48 flex items-center justify-center">
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'conic-gradient(#22c55e 0% 45%, #e17575 45% 75%, #fbbf24 75% 100%)',

            WebkitMask: 'radial-gradient(farthest-side, transparent 72%, black 73%)',
            mask: 'radial-gradient(farthest-side, transparent 72%, black 73%)',
          }}
        />

        <div className="text-center z-10">
          <p className="font-bold text-4xl text-dark-default leading-none">145</p>
          <p className="text-[#A3AED0] text-sm mt-2">Projects</p>
        </div>
      </div>

      <div className="mt-10 w-full flex flex-col items-center">
        <div className="space-y-4 font-bold flex flex-col items-start">
          <LegendItem color="bg-[#22c55e]" label="65 - Completed" />
          <LegendItem color="bg-[#e17575]" label="50 - In progress" />
          <LegendItem color="bg-[#fbbf24]" label="30 - Pending" />
        </div>
      </div>
    </div>
  );
}
