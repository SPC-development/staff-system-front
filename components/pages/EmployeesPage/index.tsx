'use client';
import React, { useMemo, useState, useEffect, useCallback } from 'react';
import Card from '@/components/atoms/Card';
import { EMPLOYEES } from '@/mock/Employees';
import PageHeader from '@/components/organisms/PageHeader';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { IEmployee } from '@/interfaces/Employee';
import TextInput from '@/components/atoms/TextInput';
import Table, { Column } from '../../organisms/ITable';
import { ArrowBack, ArrowForward } from '@mui/icons-material';
import EmployeeCard from './EmployeeCard';

const PAGE_SIZE = 5;

const EmployeesPage = () => {
  const router = useRouter();
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: PAGE_SIZE,
  });
  const [nameFilter, setNameFilter] = useState('');
  const [isMobile, setIsMobile] = useState<boolean>(false);

  const checkIfMobile = () => {
    if (window.innerWidth < 1350) {
      setIsMobile(true);
    } else {
      setIsMobile(false);
    }
  };
  useEffect(() => {
    console.log('check is mobile !!');
    window.addEventListener('resize', checkIfMobile);
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  const filteredData = useMemo(() => {
    return EMPLOYEES.filter((emp) => {
      const fullName = `${emp.firstName} ${emp.lastname}`.toLowerCase();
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

  const handleRowClick = React.useCallback(
    (employeeId: string) => {
      router.push(`/employees/${employeeId}`);
    },
    [router]
  );

  const nextPage = useCallback(() => {
    setPagination((prev) => ({ ...prev, pageIndex: prev.pageIndex + 1 }));
  }, [nameFilter]);

  const previousPage = useCallback(() => {
    setPagination((prev) => ({ ...prev, pageIndex: prev.pageIndex - 1 }));
  }, [nameFilter]);

  // name | id | email | phonenumber | employee type | action
  const employeeColumns: Column<Omit<IEmployee, 'evaluation'>>[] = [
    {
      key: 'firstName',
      title: 'Name',
      render: (data) => (
        <div className="flex flex-col">
          <div className="font-medium text-xl text-center">
            {data.firstName} {data.lastname}
          </div>
          <div className="flex items-center gap-2">
            {data.avatar && (
              <div className="w-12 h-12 bg-red-400 rounded-full relative">
                <Image
                  src={data.avatar}
                  alt={`${data.firstName} ${data.lastname}`}
                  fill
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            )}

            <div className="min-w-0 flex-1">
              <div className="text-lg text-gray-500 truncate">{data.position}</div>
              <div className="text-medium text-gray-400 truncate">{data.email}</div>
            </div>
          </div>
        </div>
      ),
    },
    {
      key: 'id',
      title: 'ID',
    },
    {
      key: 'email',
      title: 'Email',
    },
    {
      key: 'phoneNumber',
      title: 'Phone Number',
      render: (data) => (
        <p>
          ({data.codeCountry}) {data.phoneNumber}{' '}
        </p>
      ),
    },
    {
      key: 'employeeType',
      title: 'Employee Type',
    },
  ];

  return (
    <Card
      color="white"
      className="mt-4 sm:mt-8 py-4 px-4 sm:py-6 sm:px-6 mb-8 flex flex-col max-w-7xl mx-auto gap-8 sm:gap-8"
    >
      <div className="flex flex-col sm:flex-row justify-between gap-4 sm:gap-0">
        <PageHeader
          title="Total Employees"
          button={{
            children: 'Add Employee',
            handleClick: () => {
              router.push('/employees/add');
            },
          }}
        />
        <div className="w-full md:w-auto">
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
      </div>

      <div className="overflow-hidden">
        {isMobile ? (
          <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
            {paginatedData.map((emp) => (
              <EmployeeCard key={emp.id} employee={emp} onCardClick={() => handleRowClick(emp.id)} />
            ))}
          </div>
        ) : (
          <Table<IEmployee>
            columns={employeeColumns}
            data={paginatedData}
            onRowClick={(data) => handleRowClick(data.id)}
          />
        )}

        <div className="flex items-center justify-center py-4 gap-4">
          <button
            disabled={pagination.pageIndex <= 0 ? true : false}
            // disabled={true}
            onClick={previousPage}
            className="flex justify-center cursor-pointer disabled:cursor-no-drop disabled:bg-gray-300 items-center p-2 rounded-md border border-gray-200"
          >
            <ArrowBack className="text-gray-400" fontSize="small" />
          </button>
          <p>
            page {pagination.pageIndex + 1} / {pageCount}
          </p>
          <button
            onClick={() => nextPage()}
            disabled={pagination.pageIndex >= pageCount - 1 ? true : false}
            className="flex justify-center cursor-pointer items-center disabled:cursor-no-drop disabled:bg-gray-300 p-2 rounded-md border border-gray-200"
          >
            <ArrowForward className="text-gray-400" fontSize="small" />
          </button>
        </div>
      </div>
    </Card>
  );
};

export default EmployeesPage;

// 'use client';
// import React, { useMemo, useState, useEffect } from 'react';
// import Card from '@/components/atoms/Card';
// import IconButton from '@/components/molecules/IconButton';
// import Table from '@/components/organisms/Table';
// import NextIcon from '@mui/icons-material/ArrowForwardIos';
// import CardUser from '@/components/organisms/CardUser';
// import { EMPLOYEES } from '@/mock/Employees';
// import PageHeader from '@/components/organisms/PageHeader';
// import { useRouter } from 'next/navigation';
// import Image from 'next/image';
// import { IEmployee } from '@/interfaces/Employee';
// import TextInput from '@/components/atoms/TextInput';

// const PAGE_SIZE = 10;

// const EmployeesPage = () => {
//   const router = useRouter();
//   const [pagination, setPagination] = useState({
//     pageIndex: 0,
//     pageSize: PAGE_SIZE,
//   });
//   const [nameFilter, setNameFilter] = useState('');
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const checkIfMobile = () => setIsMobile(window.innerWidth < 768);
//     checkIfMobile();
//     window.addEventListener('resize', checkIfMobile);
//     return () => window.removeEventListener('resize', checkIfMobile);
//   }, []);

//   const filteredData = useMemo(() => {
//     return EMPLOYEES.filter((emp) => {
//       const fullName = `${emp.firstName} ${emp.lastname}`.toLowerCase();
//       return fullName.includes(nameFilter.toLowerCase());
//     });
//   }, [nameFilter]);

//   useEffect(() => {
//     setPagination((prev) => ({ ...prev, pageIndex: 0 }));
//   }, [nameFilter]);

//   const paginatedData = useMemo(() => {
//     const start = pagination.pageIndex * pagination.pageSize;
//     const end = start + pagination.pageSize;
//     return filteredData.slice(start, end);
//   }, [filteredData, pagination]);

//   const pageCount = Math.ceil(filteredData.length / PAGE_SIZE);

//   const handleRowClick = React.useCallback(
//     (employeeId: string) => {
//       router.push(`/employees/${employeeId}`);
//     },
//     [router]
//   );

//   const handleNextClick = React.useCallback(
//     (employeeId: string, e: React.MouseEvent) => {
//       e.stopPropagation();
//       router.push(`/employees/${employeeId}`);
//     },
//     [router]
//   );

//   const columns = useMemo(() => {
//     if (isMobile) {
//       return [
//         {
//           header: 'Employee',
//           accessorKey: 'firstName',
//           cell: ({ row }: { row: { original: IEmployee } }) => {
//             const { id, firstName, lastname, avatar, position, email } = row.original;
//             return (
//               <div
//                 className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
//                 onClick={() => handleRowClick(id)}
//               >
//                 {avatar && (
//                   <div className="w-8 h-8 rounded-full overflow-hidden">
//                     <Image src={avatar} alt={`${firstName} ${lastname}`} fill className="w-full h-full object-cover" />
//                   </div>
//                 )}
//                 <div className="min-w-0 flex-1">
//                   <div className="font-medium text-sm truncate">
//                     {firstName} {lastname}
//                   </div>
//                   <div className="text-xs text-gray-500 truncate">{position}</div>
//                   <div className="text-xs text-gray-400 truncate">{email}</div>
//                 </div>
//               </div>
//             );
//           },
//         },
//         {
//           header: 'Details',
//           accessorKey: 'id',
//           cell: ({ row }: { row: { original: IEmployee } }) => {
//             const { id, phoneNumber, employeeType } = row.original;
//             return (
//               <div
//                 className="flex flex-col text-xs cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
//                 onClick={() => handleRowClick(id)}
//               >
//                 <div>
//                   <span className="font-semibold">ID:</span> {id}
//                 </div>
//                 <div>
//                   <span className="font-semibold">Phone:</span> {phoneNumber}
//                 </div>
//                 <div>
//                   <span className="font-semibold">Type:</span> {employeeType}
//                 </div>
//               </div>
//             );
//           },
//         },
//         {
//           id: 'actions',
//           header: '',
//           accessorKey: 'actions',
//           cell: ({ row }: { row: { original: IEmployee } }) => {
//             const { id } = row.original;
//             return (
//               <div className="flex justify-center">
//                 <IconButton
//                   icon={<NextIcon sx={{ fontSize: 16 }} />}
//                   bgColor="secondary"
//                   onClick={(e: React.MouseEvent) => handleNextClick(id, e)}
//                 />
//               </div>
//             );
//           },
//         },
//       ];
//     }

//     return [
//       {
//         header: 'Name',
//         accessorKey: 'firstName',
//         cell: ({ row }: { row: { original: IEmployee } }) => {
//           const { id, firstName, lastname, avatar, position } = row.original;
//           return (
//             <div
//               className="cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
//               onClick={() => handleRowClick(id)}
//             >
//               <CardUser
//                 firstName={firstName ?? ''}
//                 lastname={lastname ?? ''}
//                 avatar={avatar ?? ''}
//                 position={position ?? ''}
//               />
//             </div>
//           );
//         },
//       },
//       {
//         header: 'ID',
//         accessorKey: 'id',
//         cell: ({ row }: { row: { original: IEmployee } }) => {
//           const { id } = row.original;
//           return (
//             <div
//               className="cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
//               onClick={() => handleRowClick(id)}
//             >
//               {id}
//             </div>
//           );
//         },
//       },
//       {
//         header: 'Email',
//         accessorKey: 'email',
//         cell: ({ row }: { row: { original: IEmployee } }) => {
//           const { id, email } = row.original;
//           return (
//             <div
//               className="cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
//               onClick={() => handleRowClick(id)}
//             >
//               {email}
//             </div>
//           );
//         },
//       },
//       {
//         header: 'Phone Number',
//         accessorKey: 'phoneNumber',
//         cell: ({ row }: { row: { original: IEmployee } }) => {
//           const { id, phoneNumber, codeCountry } = row.original;
//           return (
//             <div
//               className="cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
//               onClick={() => handleRowClick(id)}
//             >
//               ({codeCountry}) {phoneNumber}
//             </div>
//           );
//         },
//       },
//       {
//         header: 'Employee Type',
//         accessorKey: 'employeeType',
//         cell: ({ row }: { row: { original: IEmployee } }) => {
//           const { id, employeeType } = row.original;
//           return (
//             <div
//               className="cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
//               onClick={() => handleRowClick(id)}
//             >
//               {employeeType}
//             </div>
//           );
//         },
//       },
//       {
//         id: 'actions',
//         header: '',
//         accessorKey: 'actions',
//         cell: ({ row }: { row: { original: IEmployee } }) => {
//           const { id } = row.original;
//           return (
//             <div className="float-right">
//               <IconButton
//                 icon={<NextIcon />}
//                 bgColor="secondary"
//                 onClick={(e: React.MouseEvent) => handleNextClick(id, e)}
//               />
//             </div>
//           );
//         },
//       },
//     ];
//   }, [isMobile, handleNextClick, handleRowClick]);

//   return (
//     <Card color="white" className="mt-4 sm:mt-8 py-4 px-4 sm:py-6 sm:px-6 mb-8 flex flex-col gap-8 sm:gap-8">
//       <div className="flex flex-col sm:flex-row justify-between gap-4 sm:gap-0">
//         <PageHeader
//           title="Total Employees"
//           button={{
//             children: 'Add Employee',
//             handleClick: () => {
//               router.push('/employees/add');
//             },
//           }}
//         />
//         <div className="w-full md:w-auto">
//           <div className="mt-0 sm:mt-10">
//             <TextInput
//               id="name-filter"
//               type="text"
//               value={nameFilter}
//               onChange={(e) => setNameFilter(e.target.value)}
//               placeholder="Filter by name"
//               variant="outlined"
//               className="w-full md:w-64"
//             />
//           </div>
//         </div>
//       </div>

//       <div className="overflow-hidden">
//         <Table
//           columns={columns}
//           data={paginatedData}
//           pageCount={pageCount}
//           onPaginationChange={setPagination}
//           pagination={pagination}
//         />
//       </div>
//     </Card>
//   );
// };

// export default EmployeesPage;
