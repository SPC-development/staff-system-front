'use client';

import React from 'react';
import EmployeeMiniRow from '../EmployeeMiniRow';

export default function BestEmployeesCard() {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border-l-[6px] border-primary-default hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-[#A3AED0] text-[11px] font-bold uppercase tracking-wide">Best Employees</p>
          <p className="text-dark-default text-xs font-medium mt-0.5">May 2024</p>
        </div>
        <span className="text-primary-default text-[10px] font-bold cursor-pointer hover:underline">See All</span>
      </div>
      <EmployeeMiniRow name="Mohamed mostafa" role="UI UX" />
      <EmployeeMiniRow name="Mohamed mostafa" role="UI UX" />
    </div>
  );
}
