'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import userImage from '@/public/images/users/avatar.jpeg';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import IconButton from '@/components/ui/buttons/IconButton';
import { employees} from "@/mock/AttendanceEmployee"
import { SelectInput } from '@/components/ui/forms/inputs';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const Attendance = () => {
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [currentMonth, setCurrentMonth] = useState(`${months[new Date().getMonth()]}`);
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  const toggleSortOrder = () => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
  };

  const prevMonth = () => {
    const date = new Date(`${currentMonth} 1, ${currentYear}`);
    date.setMonth(date.getMonth() - 1);
    setCurrentMonth(months[date.getMonth()]);
    setCurrentYear(date.getFullYear());
  };

  const nextMonth = () => {
    const date = new Date(`${currentMonth} 1, ${currentYear}`);
    date.setMonth(date.getMonth() + 1);
    setCurrentMonth(months[date.getMonth()]);
    setCurrentYear(date.getFullYear());
  };

  const filteredEmployees = [...employees]
    .filter((e) => e.month === `${currentMonth} ${currentYear}`)
    .sort((a, b) =>
      sortOrder === 'asc' ? a.attendance - b.attendance : b.attendance - a.attendance
    );

  return (
    <div className="max-w-full p-6">
      <h1 className="text-full font-semibold text-2xl mb-6">Attendance Report</h1>

      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-2">
          <IconButton
            icon={<ChevronLeft className="w-5 h-5" />}
            onClick={prevMonth}
            textColor="primary"
            bgColor="beige"
            bgVariant="dark"
          />

          <span className="font-medium text-primary-default">
            {`${currentMonth} ${currentYear}`}
          </span>

          <IconButton
            icon={<ChevronRight className="w-5 h-5" />}
            onClick={nextMonth}
            textColor="primary"
            bgColor="beige"
            bgVariant="dark"
          />
        </div>
        <SelectInput
          id="sortOrder"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
          options={[
            { value: 'asc', label: 'Least To Most' },
            { value: 'desc', label: 'Most To Least' },
          ]}
          className="max-w-[180px] bg-white"
          />
      </div>

      <TableContainer component={Paper} className="rounded-lg overflow-hidden" sx={{ boxShadow: 'none' }}>
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f9fafb' }}>
              <TableCell sx={{ 
                fontSize: '1.25rem', 
                fontWeight: 500, 
                color: '#0891b2',
                textAlign: 'left !important'
              }}>
                Employee
              </TableCell>
              <TableCell sx={{ 
                fontSize: '1.25rem', 
                fontWeight: 500, 
                color: '#0891b2',
                textAlign: 'left !important'
              }}>
                Attendance
              </TableCell>
              <TableCell sx={{ 
                fontSize: '1.25rem', 
                fontWeight: 500, 
                color: '#0891b2',
                textAlign: 'left !important'
              }}>
                Absence
              </TableCell>
              <TableCell sx={{ 
                fontSize: '1.25rem', 
                fontWeight: 500, 
                color: '#0891b2',
                textAlign: 'left !important'
              }}>
                Action
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredEmployees.map((employee) => (
              <TableRow
                key={employee.id}
                sx={{ 
                  '&:hover': { 
                    backgroundColor: '#f9fafb' 
                  },
                  cursor: 'pointer'
                }}
              >
                <TableCell sx={{ padding: '24px' }}>
                  <div className="flex items-center space-x-3">
                    <Image
                      src={userImage}
                      alt={`${employee.firstName} ${employee.lastName}`}
                      className="w-8 h-8 rounded-full bg-gray-200"
                    />
                    <span className="font-medium text-gray-800">
                      {employee.firstName} {employee.lastName}
                    </span>
                  </div>
                </TableCell>
                <TableCell sx={{ padding: '24px', color: '#374151' }}>
                  {employee.attendance} Days
                </TableCell>
                <TableCell sx={{ padding: '24px', color: '#374151' }}>
                  {employee.absence} Days
                </TableCell>
                <TableCell sx={{ padding: '24px' }}>
                  <Link href={`/attendance/${employee.id}`}>
                    <ChevronRight className="w-6 h-6 text-gray-500 cursor-pointer hover:text-primary-dark rounded-full" />
                  </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default Attendance;