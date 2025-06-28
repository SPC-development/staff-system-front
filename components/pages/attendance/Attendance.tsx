'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import userImage from '@/public/images/users/avatar.jpeg';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import IconButton from '@/components/ui/buttons/IconButton';
import { employees } from '@/mock/AttendanceEmployee';
import { SelectInput } from '@/components/ui/forms/inputs';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import PageHeader from '@/components/ui/navigation/PageHeader';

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

const tableHeaders = ['Employee', 'Attendance', 'Absence', 'Action'];

const Attendance = () => {
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [currentMonth, setCurrentMonth] = useState(months[new Date().getMonth()]);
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
    .sort((a, b) => (sortOrder === 'asc' ? a.attendance - b.attendance : b.attendance - a.attendance));

  return (
    <div className="max-w-full p-6">
      <PageHeader title="Attendance Report" />

      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-2">
          <IconButton
            icon={<ChevronLeft className="w-5 h-5" />}
            onClick={prevMonth}
            textColor="primary"
            bgColor="beige"
            bgVariant="dark"
          />

          <span className="font-medium text-primary-default">{`${currentMonth} ${currentYear}`}</span>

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

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              {tableHeaders.map((header) => (
                <TableCell key={header}>{header}</TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredEmployees.map((employee) => (
              <TableRow key={employee.id}>
                <TableCell>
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

                <TableCell>{employee.attendance} Days</TableCell>
                <TableCell>{employee.absence} Days</TableCell>

                <TableCell>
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
