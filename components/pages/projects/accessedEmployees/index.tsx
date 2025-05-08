'use client';

import Image from 'next/image';
import userImage from '@/public/images/users/avatar.jpeg';

export default function AccessedEmployees() {
  
  const employees = [
    { id: 1, name: 'Mohammed Elzawi', position: 'UI/UX Designer' },
    { id: 2, name: 'Mohammed Elzawi', position: 'Front-End Developer' },
    { id: 3, name: 'Mohammed Elzawi', position: 'Back-End Developer' },
    { id: 4, name: 'Mohammed Elzawi', position: 'Tester' },
  ];

  return (
    <div className="p-8">
      <h1 className="text-3xl font-semibold text-dark-default mb-10">Accessed Employees</h1>
      <table className="w-full">
        <thead>
          <tr className="bg-secondary-light rounded-md overflow-hidden">
            <th className="px-6 py-3 text-left text-2xl font-medium text-primary-dark">Employee</th>
            <th className="px-6 py-3 text-left text-2xl font-medium text-primary-dark">Position</th>
            <th className="px-6 py-3 text-left text-2xl font-medium text-primary-dark">Invitation</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-secondary-light">
          {employees.map((employee) => (
            <tr key={employee.id} className="">
              <td className="px-6 py-6">
                <div className="flex items-center">
                  <Image src={userImage} alt="user" className="w-12 h-12 rounded-full" />
                  <div className="ml-4">
                    <div className="text-xl font-medium text-dark-default">{employee.name}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="text-xl text-dark-default">{employee.position}</div>
              </td>
              <td className="px-6 py-4">
                <button className="px-4 py-2 rounded-md text-xl font-medium bg-primary-default text-white-default">
                  Invite
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
