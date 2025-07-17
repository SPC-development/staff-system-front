'use client';

import { useMemo, useState, useEffect } from 'react';
import { CLIENTS } from '@/mock/Clients';
import Client from '@/interfaces/Client';
import CardUser from '@/components/ui/display/CardUser';
import IconButton from '@/components/ui/buttons/IconButton';
import NextIcon from '@mui/icons-material/ArrowForwardIos';

const PAGE_SIZE = 10;

const employmentOptions = [
  { value: 'All', label: 'All' },
  { value: 'Individual', label: 'Individual' },
  { value: 'Company', label: 'Company' },
  { value: 'VIP', label: 'VIP' },
];

const getClientDetails = (client: Client | null) =>
  client
    ? [
        { label: 'Country', value: client.country },
        { label: 'Evaluation', value: client.evaluation },
        { label: 'No. Identity', value: client.idNumber },
        { label: 'Pre-Cooperation', value: client.preCoop },
        { label: 'Total Projects', value: client.totalProjects },
      ]
    : [];

const useClient = () => {
  const [selectedItem, setSelectedItem] = useState<Client | null>(null);
  const [open, setOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [value, setValue] = useState('all');
  const [nameFilter, setNameFilter] = useState('');
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: PAGE_SIZE,
  });

  const toggleDrawer = (value: boolean) => () => {
    setOpen(value);
  };

  const handleDelete = () => {
    console.log('Employee deleted:', selectedItem);
    setConfirmOpen(false);
    setOpen(false);
  };

  const filteredData = useMemo(() => {
    return CLIENTS.filter((emp) => {
      const fullName = `${emp.firstName} ${emp.lastName}`.toLowerCase();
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

  const columns = useMemo(
    () => [
      {
        header: 'Name',
        accessorKey: 'firstName',
        cell: ({ row }: { row: { original: Client } }) => {
          const { firstName, lastName, image } = row.original;
          return <CardUser firstname={firstName ?? ''} lastname={lastName ?? ''} avatar={image ?? ''} position="" />;
        },
      },
      {
        header: 'Classification',
        accessorKey: 'classification',
      },
      {
        header: 'Total Projects',
        accessorKey: 'totalProjects',
      },
      {
        header: 'No.Identity',
        accessorKey: 'idNumber',
      },
      {
        header: 'Pre-Cooperation',
        accessorKey: 'preCoop',
        cell: ({ row }: { row: { original: Client } }) => {
          const preCoopValue = row.original.preCoop;
          return <span className="text-green-600 font-bold">{preCoopValue}</span>;
        },
      },
      {
        id: 'actions',
        size: 100,
        header: '',
        accessorKey: 'actions',
        cell: ({ row }: { row: { original: Client } }) => (
          <div
            className="float-right cursor-pointer"
            onClick={() => {
              setSelectedItem(row.original);
              setOpen(true);
            }}
          >
            <IconButton icon={<NextIcon />} bgColor="secondary" />
          </div>
        ),
      },
    ],
    []
  );

  return {
    selectedItem,
    setSelectedItem,
    open,
    setOpen,
    confirmOpen,
    setConfirmOpen,
    pagination,
    setPagination,
    value,
    setValue,
    nameFilter,
    setNameFilter,
    pageCount,
    paginatedData,
    columns,
    handleDelete,
    toggleDrawer,
    employmentOptions,
    getClientDetails,
  };
};

export default useClient;
