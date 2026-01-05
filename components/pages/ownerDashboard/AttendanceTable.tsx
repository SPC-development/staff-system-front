'use client';

import React from 'react';
import Text from '@/components/ui/typography/Text';
import Image from 'next/image';

export interface AttendanceRecord {
  name: string;
  id: string;
  attendance: number;
  absence: number;
  status: 'Part Time' | 'Full Time';
  avatar: string;
  role: string;
}

interface AttendanceTableProps {
  data: AttendanceRecord[];
}

export default function AttendanceTable({ data }: AttendanceTableProps) {
  return (
    <div className="xl:col-span-8 bg-white p-8 rounded-3xl shadow-sm border border-gray-100 overflow-x-auto hover:shadow-md transition-shadow">
      <div className="flex justify-between items-center mb-8">
        <Text className="font-bold text-xl text-[#1f2937]">Attendance And Absence</Text>
        <Text className="text-[#3b5998] cursor-pointer text-sm font-bold hover:underline">View All</Text>
      </div>

      <table className="w-full text-left min-w-[600px]">
        <thead className="text-gray-400 text-sm border-b border-gray-50 font-medium">
          <tr>
            <th className="pb-4 font-bold text-base text-[#1f2937]">Name</th>
            <th className="pb-4 font-bold text-base text-[#1f2937]">ID</th>
            <th className="pb-4 text-center font-bold text-base text-[#1f2937]">Attendance</th>
            <th className="pb-4 text-center font-bold text-base text-[#1f2937]">Absence</th>
            <th className="pb-4 text-center font-bold text-base text-[#1f2937]">Status</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-50">
          {data.map((row, idx) => (
            <tr key={idx} className="text-sm hover:bg-gray-50/50 transition-colors">
              <td className="py-4 flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
                  <Image src={row.avatar} alt="avatar" fill className="object-cover" />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-[15px] text-[#1f2937]">{row.name}</span>

                  <span className="text-lg text-[12px] text-gray-400 font-large">{row.role}</span>
                </div>
              </td>

              <td className="py-4 text-[12px] text-gray-600 font-medium">{row.id}</td>
              <td className="py-4 text-[12px] font-semibold text-center text-[#1f2937]">{row.attendance}</td>
              <td className="py-4 text-[12px] font-semibold text-center text-[#1f2937]">{row.absence}</td>

              <td className="py-4 text-center">
                <span
                  className={`inline-block w-28 py-1.5 rounded-lg text-[12px] font-bold text-white shadow-sm transition-all ${
                    row.status === 'Full Time' ? 'bg-[#3b5998]' : 'bg-[#4fb8e5]'
                  }`}
                >
                  {row.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
