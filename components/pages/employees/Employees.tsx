'use client';
import React, { useMemo, useState, useEffect } from 'react';
import Card from '@/components/ui/display/Card';
import IconButton from '@/components/ui/buttons/IconButton';
import Table from '@/components/ui/display/Table';
import NextIcon from '@mui/icons-material/ArrowForwardIos';
import CardUser from '@/components/ui/display/CardUser';
import { EMPLOYEES } from '@/mock/Employees';
import Employee from '@/interfaces/Employee';
import { TextInput } from '@/components/ui/forms';
import PageHeader from '@/components/ui/navigation/PageHeader';

const PAGE_SIZE = 10;

const Employees = () => {
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: PAGE_SIZE,
  });
  const [nameFilter, setNameFilter] = useState('');

  const filteredData = useMemo(() => {
    return EMPLOYEES.filter((emp) => {
      const fullName = `${emp.firstname} ${emp.lastname}`.toLowerCase();
      return fullName.includes(nameFilter.toLowerCase());
    });
  }, [nameFilter]);

  useEffect(() => {
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  }, [nameFilter]);

  const paginatedData = useMemo(() => {
    const start = pagination.pageIndex * pagination.pageSize;
    const end = start + pagination.pageSize;
    return filteredData.slice(start, end);
  }, [filteredData, pagination]);

  const pageCount = Math.ceil(filteredData.length / pagination.pageSize);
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
      <div className="flex justify-between">
        <PageHeader
          title="Total Employees"
          button={{
            children: 'Add Employee',
            handleClick: () => {
              /* Add logic */
            },
          }}
        />
        <div className="mt-10">
          <TextInput
            id="name-filter"
            type="text"
            value={nameFilter}
            onChange={(e) => setNameFilter(e.target.value)}
            placeholder="Filter by name"
            variant="outlined"
          />
        </div>
      </div>

      <Table
        columns={columns}
        data={paginatedData}
        pageCount={pageCount}
        onPaginationChange={setPagination}
        pagination={pagination}
      />
    </Card>
  );
};
export default Employees;
