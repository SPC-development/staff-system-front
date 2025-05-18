'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import Image from 'next/image';
import userImage from '@/public/images/users/avatar.jpeg';

interface Employee {
  id: number;
  name: string;
  attendance: number;
  absence: number;
  month: string;
}

const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const Attendance = () => {
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [currentMonth, setCurrentMonth] = useState(`${months[new Date().getMonth()]}`);
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  // Sample employee data
  const employees: Employee[] = [
    { id: 1, name: 'Mohammed Eltawil', attendance: 18, absence: 4, month: 'May 2025' },
    { id: 2, name: 'Mohammed Eltawil', attendance: 10, absence: 4, month: 'May 2025' },
    { id: 3, name: 'Mohammed Eltawil', attendance: 18, absence: 4, month: 'May 2025' },
    { id: 4, name: 'Mohammed Eltawil', attendance: 18, absence: 4, month: 'May 2025' },
    { id: 5, name: 'Mohammed Eltawil', attendance: 18, absence: 4, month: 'June 2025' },
    { id: 6, name: 'Mohammed Eltawil', attendance: 17, absence: 4, month: 'June 2025' },
    { id: 7, name: 'Mohammed Eltawil', attendance: 18, absence: 4, month: 'June 2025' },
    { id: 8, name: 'Mohammed Eltawil', attendance: 18, absence: 4, month: 'June 2025' },
  ];

  let sortedEmployees = [...employees]
    .sort((a, b) => {
      if (sortOrder === 'asc') {
        return a.attendance - b.attendance;
      } else {
        return b.attendance - a.attendance;
      }
    })
    .filter((employee) => employee.month === `${currentMonth} ${currentYear}`);

  const toggleSortOrder = () => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
  };

  const prevMonth = () => {
    const currentDate = new Date(`${currentMonth}-${currentYear}`);
    const prevMonthIndex = (currentDate.getMonth() - 1 + 12) % 12;
    const prevYear = currentDate.getFullYear() - (currentDate.getMonth() === 0 ? 1 : 0);
    setCurrentMonth(`${months[prevMonthIndex]}`);
    setCurrentYear(prevYear);
  };

  const nextMonth = () => {
    const currentDate = new Date(`${currentMonth}-${currentYear}`);
    const nextMonthIndex = (currentDate.getMonth() + 1) % 12;
    const nextYear = currentDate.getFullYear() + (currentDate.getMonth() === 11 ? 1 : 0);
    setCurrentMonth(`${months[nextMonthIndex]}`);
    setCurrentYear(nextYear);
  };
  return (
    <div className="max-w-full p-6">
      <h1 className="text-full font-semibold text-2xl mb-6">Attendance Report</h1>

      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-2">
          <button className="p-2 rounded-full hover:bg-gray-100" onClick={prevMonth}>
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <span className="font-medium text-primary-default">{`${currentMonth} ${currentYear}`}</span>
          <button className="p-2 rounded-full hover:bg-gray-100" onClick={nextMonth}>
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <select
          className="flex items-center px-4 py-2 border rounded-lg text-primary-default hover:bg-gray-50"
          value={sortOrder}
          defaultValue="asc"
          onChange={toggleSortOrder}
        >
          <option value="asc">Least To Most</option>
          <option value="desc">Most To Least</option>
          <ChevronDown className="ml-2 w-4 h-4" />
        </select>
      </div>

      <div className="bg-white rounded-lg overflow-hidden">
        <div className="bg-gray-50 px-6 py-4 grid grid-cols-3 items-center">
          <div className="text-xl font-medium text-cyan-700">Employee</div>
          <div className="text-xl font-medium text-cyan-700">Attendance</div>
          <div className="text-xl font-medium text-cyan-700">Absence</div>
        </div>

        <div className="">
          {sortedEmployees.map((employee) => (
            <div key={employee.id} className="px-6 py-6 grid grid-cols-3 items-center hover:bg-gray-50">
              <div className="flex items-center space-x-3">
                <Image src={userImage} alt={employee.name} className="w-8 h-8 rounded-full bg-gray-200" />
                <span className="font-medium text-gray-800">{employee.name}</span>
              </div>
              <div className="text-gray-700">{employee.attendance} Days</div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">{employee.absence} Days</span>
                <Link href={`/attendance/${employee.id}`}>
                  <ChevronRight className="w-6 h-6 text-gray-500 cursor-pointer hover:text-gray-800 bg-gray-100 rounded-full" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Attendance;
