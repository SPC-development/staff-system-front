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
import { useRouter } from 'next/navigation';
import Image from 'next/image';

const PAGE_SIZE = 10;

const Employees = () => {
  const router = useRouter();
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: PAGE_SIZE,
  });
  const [nameFilter, setNameFilter] = useState('');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIfMobile = () => setIsMobile(window.innerWidth < 768);
    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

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

  const pageCount = Math.ceil(filteredData.length / PAGE_SIZE);

  // Function to handle row clicks (for editing employees)
  const handleRowClick = React.useCallback(
    (employeeId: string) => {
      router.push(`/employees/${employeeId}`);
    },
    [router]
  );

  const handleNextClick = React.useCallback(
    (employeeId: string, e: React.MouseEvent) => {
      e.stopPropagation();
      router.push(`/employees/${employeeId}`);
    },
    [router]
  );

  // Responsive columns
  const columns = useMemo(() => {
    // Mobile columns (compact view)
    if (isMobile) {
      return [
        {
          header: 'Employee',
          accessorKey: 'firstname',
          cell: ({ row }: { row: { original: Employee } }) => {
            const { id, firstname, lastname, avatar, position, email } = row.original;
            return (
              <div
                className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
                onClick={() => handleRowClick(id)}
              >
                {avatar && (
                  <div className="relative w-8 h-8 rounded-full overflow-hidden">
                    <Image src={avatar} alt={`${firstname} ${lastname}`} fill className="object-cover" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="font-medium text-base truncate">
                    {firstname} {lastname}
                  </div>
                  <div className="text-sm text-gray-500 truncate">{position}</div>
                  <div className="text-sm text-gray-400 truncate">{email}</div>
                </div>
              </div>
            );
          },
        },
        {
          header: 'Details',
          accessorKey: 'id',
          cell: ({ row }: { row: { original: Employee } }) => {
            const { id, phoneNumber, employeeType } = row.original;
            return (
              <div
                className="flex flex-col text-sm cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
                onClick={() => handleRowClick(id)}
              >
                <div>
                  <span className="font-semibold">ID:</span> {id}
                </div>
                <div>
                  <span className="font-semibold">Phone:</span> {phoneNumber}
                </div>
                <div>
                  <span className="font-semibold">Type:</span> {employeeType}
                </div>
              </div>
            );
          },
        },
        {
          id: 'actions',
          header: '',
          accessorKey: 'actions',
          cell: ({ row }: { row: { original: Employee } }) => {
            const { id } = row.original;
            return (
              <div className="flex justify-center">
                <IconButton
                  icon={<NextIcon sx={{ fontSize: 16 }} />}
                  bgColor="secondary"
                  onClick={(e: React.MouseEvent) => handleNextClick(id, e)}
                />
              </div>
            );
          },
        },
      ];
    }

    // Desktop columns (full view)
    return [
      {
        header: 'Name',
        accessorKey: 'firstname',
        cell: ({ row }: { row: { original: Employee } }) => {
          const { id, firstname, lastname, avatar, position } = row.original;
          return (
            <div
              className="cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
              onClick={() => handleRowClick(id)}
            >
              <CardUser
                firstname={firstname ?? ''}
                lastname={lastname ?? ''}
                avatar={avatar ?? ''}
                position={position ?? ''}
              />
            </div>
          );
        },
      },
      {
        header: 'ID',
        accessorKey: 'id',
        cell: ({ row }: { row: { original: Employee } }) => {
          const { id } = row.original;
          return (
            <div
              className="cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
              onClick={() => handleRowClick(id)}
            >
              {id}
            </div>
          );
        },
      },
      {
        header: 'Email',
        accessorKey: 'email',
        cell: ({ row }: { row: { original: Employee } }) => {
          const { id, email } = row.original;
          return (
            <div
              className="cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
              onClick={() => handleRowClick(id)}
            >
              {email}
            </div>
          );
        },
      },
      {
        header: 'Phone Number',
        accessorKey: 'phoneNumber',
        cell: ({ row }: { row: { original: Employee } }) => {
          const { id, phoneNumber } = row.original;
          return (
            <div
              className="cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
              onClick={() => handleRowClick(id)}
            >
              {phoneNumber}
            </div>
          );
        },
      },
      {
        header: 'Employee Type',
        accessorKey: 'employeeType',
        cell: ({ row }: { row: { original: Employee } }) => {
          const { id, employeeType } = row.original;
          return (
            <div
              className="cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
              onClick={() => handleRowClick(id)}
            >
              {employeeType}
            </div>
          );
        },
      },
      {
        id: 'actions',
        header: '',
        accessorKey: 'actions',
        cell: ({ row }: { row: { original: Employee } }) => {
          const { id } = row.original;
          return (
            <div className="float-right">
              <IconButton
                icon={<NextIcon />}
                bgColor="secondary"
                onClick={(e: React.MouseEvent) => handleNextClick(id, e)}
              />
            </div>
          );
        },
      },
    ];
  }, [isMobile, handleNextClick, handleRowClick]);

  return (
    <Card
      borderColor="primary"
      color="white"
      className="mt-4 sm:mt-8 py-4 px-4 sm:py-6 sm:px-6 mb-8 flex flex-col gap-8 sm:gap-12"
    >
      <div className="flex flex-col sm:flex-row justify-between gap-4 sm:gap-0">
        <PageHeader
          title="Total Employees"
          button={{
            children: 'Add Employee',
            handleClick: () => {
              // Navigate to add employee page
              router.push('/employees/add');
            },
          }}
        />
        <div className="mt-0 sm:mt-10">
          <TextInput
            id="name-filter"
            type="text"
            value={nameFilter}
            onChange={(e) => setNameFilter(e.target.value)}
            placeholder="Filter by name"
            variant="outlined"
            className="w-full md:w-64"
          />
        </div>
      </div>

      {/* NO horizontal scroll - responsive table */}
      <div className="w-full overflow-hidden">
        <Table
          columns={columns}
          data={paginatedData}
          pageCount={pageCount}
          onPaginationChange={setPagination}
          pagination={pagination}
          minWidth="0"
        />
      </div>
    </Card>
  );
};

export default Employees;
