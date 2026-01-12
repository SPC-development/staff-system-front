'use client';

import React from 'react';

interface EmployeeMiniRowProps {
  name: string;
  role: string;
}

export default function EmployeeMiniRow({ name, role }: EmployeeMiniRowProps) {
  return (
    <div className="flex items-center justify-between mb-4 last:mb-0">
      <div className="flex items-center gap-3">
        <div className="w-7 h-7 rounded-full bg-purple-default flex items-center justify-center text-[9px] text-white font-bold shadow-sm">
          AU
        </div>
        <div>
          <p className="text-[11px] font-extrabold text-dark-default">{name}</p>
          <p className="text-[9px] text-[#A3AED0] font-medium">({role})</p>
        </div>
      </div>
      <div className="text-base">🏅</div>
    </div>
  );
}
