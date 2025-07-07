'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Avatar, Button, Typography } from '@mui/material';

import Card from '@/components/ui/display/Card';
import Table from '@/components/ui/display/Table';
import PageHeader from '@/components/ui/navigation/PageHeader';
import Filter from '@/components/ui/buttons/Filter';

import DrawerWrapper from '../../ui/display/ViewProfile';
import ConfirmDialog from '../../ui/display/ConfirmDialog';

import useClient from '@/components/hooks/useClient';

const ClientPage = () => {
  const router = useRouter();
  const [employmentFilter, setEmploymentFilter] = React.useState('all');
  const {
    selectedItem,
    setSelectedItem,
    open,
    setOpen,
    confirmOpen,
    setConfirmOpen,
    value,
    setValue,
    nameFilter,
    setNameFilter,
    pagination,
    setPagination,
    pageCount,
    paginatedData,
    columns,
    handleDelete,
    toggleDrawer,
  } = useClient();
  const clientDetails = selectedItem
    ? [
        { label: 'Country', value: selectedItem.country },
        { label: 'Evaluation', value: selectedItem.evaluation },
        { label: 'No. Identity', value: selectedItem.idNumber },
        { label: 'Pre-Cooperation', value: selectedItem.preCoop },
        { label: 'Total Projects', value: selectedItem.totalProjects },
      ]
    : [];

  const employmentOptions = [
    { value: 'All', label: 'All' },
    { value: 'Individual', label: 'Individual' },
    { value: 'Company', label: 'Company' },
    { value: 'VIP', label: 'VIP' },
  ];

  const employmentFilterComponent = (
    <Filter value={employmentFilter} onChange={setEmploymentFilter} options={employmentOptions} />
  );

  return (
    <Card color="white" className="mt-8 mb-8 flex flex-col gap-12">
      <PageHeader
        title="Total clients"
        button={{
          children: 'New Client',
          handleClick: () => router.push('/clients/new'),
        }}
        filter={employmentFilterComponent}
      />

      <Table
        columns={columns}
        data={paginatedData}
        pageCount={pageCount}
        onPaginationChange={setPagination}
        pagination={pagination}
      />

      {selectedItem && (
        <DrawerWrapper
          open={open}
          onClose={toggleDrawer(false)}
          title="Client Profile"
          name={`${selectedItem.firstName} ${selectedItem.lastName}`}
          subtitle={selectedItem.classification}
          image={selectedItem.image}
          onEdit={() => console.log('Edit')}
          onDelete={() => setConfirmOpen(true)}
          data={clientDetails}
        />
      )}

      <ConfirmDialog
        open={confirmOpen}
        title="Delete Employee"
        description="Are you sure you want to delete employee profile? This action cannot be undone!"
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDelete}
        confirmText="Yes, Delete"
        cancelText="Cancel"
      />
    </Card>
  );
};

export default ClientPage;
