'use client';

import { IEmployee } from '@/interfaces/Employee';
import Image from 'next/image';

interface EmployeeCardProps {
  employee: IEmployee;
  onCardClick: (client: IEmployee) => void;
}

const EmployeeCard = ({ employee, onCardClick }: EmployeeCardProps) => {
  return (
    <div
      onClick={() => onCardClick(employee)}
      className="border border-gray-100 rounded-xl p-4 shadow-sm
      active:bg-gray-50 transition-all flex gap-4 w-full cursor-pointer"
    >
      {employee.avatar && (
        <div className="w-12 h-12 bg-red-400 rounded-full relative">
          <Image
            src={employee.avatar}
            alt={`${employee.firstName} ${employee.lastname}`}
            fill
            className="w-full h-full rounded-full object-cover"
          />
        </div>
      )}
      <div className="flex flex-col gap-1">
        <h3 className="font-bold text-[#111827] text-xl">
          {employee.firstName} {employee.lastname}
        </h3>
        <p className="text-lg text-gray-500">{employee.email}</p>
        <div className="flex gap-2">
          <p className="text-medium text-gray-500 underline">{employee.employeeType}</p>
          <p className="text-medium text-gray-500 underline">
            ({employee.codeCountry}) {employee.phoneNumber}
          </p>
        </div>
      </div>
    </div>
  );
};

export default EmployeeCard;
