'use client';

import Image from 'next/image';
import Link from 'next/link';
import { PATHS } from '@/utils/router.helper';
import { useState } from 'react';
import moment from 'moment'; // تأكد إنك مثبت moment: npm install moment
import { ATTENDANCE } from '@/mock/AttendanceData';
import { MonthlyNav } from '@/components/organisms/MonthlyNav';

const AttendancePage = () => {
  const [sortAscending, setSortAscending] = useState(false);

  // حالة الشهر الحالي - نبدأ من مايو 2024
  // const [currentMonth, setCurrentMonth] = useState<moment.Moment>(moment('2024-05-01'));

  // // دالة للذهاب للشهر السابق
  // const goToPreviousMonth = () => {
  //   setCurrentMonth((prev) => prev.clone().subtract(1, 'month'));
  // };

  // // دالة للذهاب للشهر التالي
  // const goToNextMonth = () => {
  //   setCurrentMonth((prev) => prev.clone().add(1, 'month'));
  // };

  // ترتيب البيانات (نفس اللي قبل)
  const sortedData = [...ATTENDANCE].sort((a, b) => {
    if (sortAscending) {
      return a.attendanceDays - b.attendanceDays;
    }
    return b.attendanceDays - a.attendanceDays;
  });

  const toggleSort = () => setSortAscending((prev) => !prev);

  const handleOnDateChange = (date: moment.Moment) => {
    console.log('on handle date change !--!');
    console.log(date.calendar());
    console.log(date);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-white rounded-lg">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Attendance Report</h1>

      {/* Top Bar - التاريخ + زر الترتيب */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
        <MonthlyNav onDateChange={handleOnDateChange} />
        {/* Date Selector - شغال دلوقتي */}
        {/* <div className="flex items-center gap-4">
          <button onClick={goToPreviousMonth} className="p-2 hover:bg-gray-100 rounded-lg transition active:scale-95">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <span className="text-xl sm:text-2xl font-semibold text-primary-default min-w-[140px] text-center">
            {currentMonth.format('MMMM YYYY')}
          </span>

          <button onClick={goToNextMonth} className="p-2 hover:bg-gray-100 rounded-lg transition active:scale-95">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div> */}

        {/* Sort Button */}
        <button
          onClick={toggleSort}
          className="flex items-center gap-3 px-6 py-3 border border-gray-300 rounded-xl bg-white hover:bg-gray-50 transition-shadow shadow-sm"
        >
          <span className="font-medium text-xl text-primary-dark">
            {sortAscending ? 'Least To Most' : 'Most To Least'}
          </span>
          <svg
            className={`w-5 h-5 transition-transform ${sortAscending ? 'rotate-90' : '-rotate-90'}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* باقي الكود زي ما هو... */}
      <div className="hidden lg:grid grid-cols-12 gap-6 px-6 py-4 bg-primary-light/30 rounded-xl font-semibold text-primary-dark">
        <div className="col-span-6">Employee</div>
        <div className="col-span-3">Attendance</div>
        <div className="col-span-2">Absence</div>
        <div className="col-span-1"></div>
      </div>

      <div className="space-y-3 mt-4">
        {sortedData.map((employee) => (
          <Link key={employee.id} href={PATHS.ATTENDANCE.ATTENDANCE_ID.replace('[id]', employee.id)} className="block">
            <div className="grid grid-cols-12 gap-4 items-center p-4 sm:p-6 rounded-xl hover:bg-primary-light/20 transition-all bg-gray-50 lg:bg-transparent">
              <div className="col-span-12 lg:col-span-6 flex items-center gap-4">
                <Image
                  src={employee.photo}
                  alt={employee.name}
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-md"
                />
                <div>
                  <p className="font-semibold text-gray-800 truncate">{employee.name}</p>
                  <div className="lg:hidden mt-2 space-y-1 text-sm text-gray-600">
                    <div>
                      Present: <span className="font-medium">{employee.attendanceDays} days</span>
                    </div>
                    <div>
                      Absent: <span className="font-medium">{employee.absenceDays} days</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hidden lg:block col-span-3 text-gray-700 font-medium">{employee.attendanceDays} Days</div>

              <div className="hidden lg:block col-span-2 text-gray-700 font-medium">{employee.absenceDays} Days</div>

              <div className="col-span-12 lg:col-span-1 flex justify-end">
                <div className="p-3 bg-primary-light/30 rounded-xl">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AttendancePage;
