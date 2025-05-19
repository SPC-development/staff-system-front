'use client';
import React, { useMemo, useState, useEffect } from 'react';
import Card from '@/components/ui/display/Card';
import IconButton from '@/components/ui/buttons/IconButton';
import AddIcon from '@mui/icons-material/Add';
import Table from '@/components/ui/display/Table';
import NextIcon from '@mui/icons-material/ArrowForwardIos';
import CardUser from '@/components/ui/display/CardUser';
import { EMPLOYEES } from '@/mock/Employees';
import Employee from '@/interfaces/Employee';

const PAGE_SIZE = 10;

const TotalEmployees = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [nameFilter, setNameFilter] = useState('');

  // filter by name requirment
  const filteredData = useMemo(() => {
    return EMPLOYEES.filter((emp) => {
      const fullName = `${emp.firstname} ${emp.lastname}`.toLowerCase();
      return fullName.includes(nameFilter.toLowerCase());
    });
  }, [nameFilter]);

  // when namefilter changess, reset to first page
  useEffect(() => {
    setCurrentPage(1);
  }, [nameFilter]);

  // Paginate the filtered by name data
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    const end = start + PAGE_SIZE;
    return filteredData.slice(start, end);
  }, [filteredData, currentPage]);

  const totalPages = Math.ceil(filteredData.length / PAGE_SIZE);
  // the columns for the table
  const columns = useMemo(
    () => [
      {
        header: 'Name',
        accessorKey: 'firstname',
        cell: ({ row }: { row: { original: Employee } }) => {
          const { firstname, lastname, avatar, position } = row.original;
          return (
            <CardUser
              firstname={firstname ?? ''}
              lastname={lastname ?? ''}
              avatar={avatar ?? ''}
              position={position ?? ''}
            />
          );
        },
      },
      {
        header: 'ID',
        accessorKey: 'id',
      },
      {
        header: 'Email',
        accessorKey: 'email',
      },
      {
        header: 'Phone Number',
        accessorKey: 'phoneNumber',
      },
      {
        header: 'Employee Type',
        accessorKey: 'employeeType',
      },
      {
        id: 'actions',
        size: 100,
        header: '',
        accessorKey: 'actions',
        cell: () => (
          <div className="float-right">
            <IconButton icon={<NextIcon />} bgColor="secondary" />
          </div>
        ),
      },
    ],
    []
  );

  return (
    <Card borderColor="primary" color="white" className="mt-8 py-6 px-6 mb-8 flex flex-col gap-12">
      <div className="w-full flex justify-between items-center">
        <h3 className="text-3xl font-semibold">Total Employees</h3>
        <div className="flex justify-end gap-2">
          <input
            type="text"
            placeholder="Filter by name"
            value={nameFilter}
            onChange={(e) => setNameFilter(e.target.value)}
            className="px-3 py-1 border border-gray-200 rounded-md text-xl text-gray-600 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
          />
          <IconButton icon={<AddIcon />} className="max-w-fit">
            Add Employee
          </IconButton>
        </div>
      </div>

      <Table columns={columns} data={paginatedData} />

      <div className="flex justify-center mt-4 gap-2">
        <button
          className="px-4 py-1 border rounded disabled:opacity-50"
          onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <span className="px-4 py-1">{`Page ${currentPage} of ${totalPages}`}</span>
        <button
          className="px-4 py-1 border rounded disabled:opacity-50"
          onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </Card>
  );
};

export default TotalEmployees;
