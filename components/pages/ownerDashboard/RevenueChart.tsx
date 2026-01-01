'use client';

import React from 'react';
import Text from '@/components/ui/typography/Text';
import ModernBarChart from '@/components/pages/dashboard/ModernBarChart';
import { FaChevronDown } from 'react-icons/fa';

export default function RevenueChart() {
  return (
    <div className="xl:col-span-8 bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-center mb-10">
        <Text className="font-bold text-xl text-dark-default">Revenue Cart</Text>
      </div>

      <div className="h-[380px] w-full relative">
        <ModernBarChart />

        <div className="flex justify-center items-center gap-2 mt-4">
          <span className="w-3 h-3 rounded-full bg-[#2d5da1]"></span>
          <span className="text-sm font-bold text-gray-500">Profits</span>
        </div>
      </div>
    </div>
  );
}
