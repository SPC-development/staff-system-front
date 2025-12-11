'use client';
import { AttendanceData } from '@/mock/AttendanceData';
import Image from 'next/image';
import Link from 'next/link';
import { PATHS } from '@/utils/router.helper';

const Attendance = () => {
  return (
    // 1. Header Section
    <div className="p-6 bg-white rounded-lg">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Attendance Report</h1>
      <div className="grid grid-cols-2 items-center w-full mb-10">
        <div className="col-span-1 flex items-center">
          <div className="ml-2 cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              className="w-5 h-5 text-black-400/90"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </div>

          <span className="mx-3 text-2xl text-center font-semibold text-primary-default">May 2024</span>

          <div className="ml-2 cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              className="w-5 h-5 text-black-400/90"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>

        <div className="col-span-1 flex justify-end">
          <button
            type="button"
            className="
            inline-flex items-center justify-between
            px-5 py-3 
            border border-gray-300 rounded-lg 
            bg-white text-primary-default
            focus:outline-none focus:ring-1 focus:ring-primary-light -500
          "
          >
            <span className="fontWeight-normal text-2xl">Least To Most</span>
            <div className="ml-2 rotate-90">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="w-6 h-6 top-2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>
        </div>
      </div>

      {/* 2. Table Structure (Headers)  */}
      <div className=" p-[20px] mb-4  rounded-lg grid grid-cols-12 gap-4 font-semibold bg-primary-light text-primary-dark ">
        <div className="col-span-6">Employee</div>
        <div className="col-span-3">Attendance</div>
        <div className="col-span-2">Absence</div>
      </div>

      <Link href={PATHS.ATTENDANCEID}>
        <div>
          {AttendanceData.map((employee, index) => (
            <div
              key={employee.id}
              className="grid grid-cols-12 gap-4 items-center px-4 hover:bg-primary-light transition duration-150 cursor-pointer p-[20px]"
              // onClick={() => (`/attendance/${employee.id}`)}
            >
              {/* Employee Column */}
              <div className="col-span-6 flex items-center space-x-3">
                <Image
                  className="w-8 h-8 rounded-full object-cover"
                  src={employee.photo}
                  alt={employee.name}
                  width={32}
                  height={32}
                />
                <span className="font-medium fontSize-lg  text-secondary-dark">{employee.name}</span>
              </div>

              {/* Attendance Column */}
              <div className="col-span-3 text-gray-600">{employee.attendanceDays} Days</div>

              {/* Absence Column */}
              <div className="col-span-2 text-gray-600">{employee.absenceDays} Days</div>

              {/* Arrow Icon */}
              <div className="col-span-1 flex justify-end">
                <div className="bg-blue-light p-2 rounded-md flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="currentColor"
                    className="w-4 h-4 text-gray-500"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Link>
    </div>
  );
};

export default Attendance;
