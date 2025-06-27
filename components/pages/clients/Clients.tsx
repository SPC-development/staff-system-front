'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Avatar, Button, Typography } from '@mui/material';

import Card from '@/components/ui/display/Card';
import Table from '@/components/ui/display/Table';
import PageHeader from '@/components/ui/navigation/PageHeader';
import Filter from '@/components/ui/buttons/Filter';

import DrawerWrapper from './DrawerWrapper';
import ConfirmDialog from './ConfirmDialog';

import useClient from '@/components/hooks/useClient';

const ClientPage = () => {
  const router = useRouter();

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

  return (
    <Card color="white" className="mt-8 mb-8 flex flex-col gap-12">
      <PageHeader
        title="Total clients"
        button={{
          children: 'New Client',
          handleClick: () => router.push('/clients/new'),
        }}
        filter={
          <Filter
            value={value}
            onChange={setValue}
            options={[
              { value: 'all', label: 'All' },
              { value: 'individual', label: 'Individual' },
              { value: 'company', label: 'Company' },
              { value: 'VIP', label: 'VIP' },
            ]}
          />
        }
      />

      <Table
        columns={columns}
        data={paginatedData}
        pageCount={pageCount}
        onPaginationChange={setPagination}
        pagination={pagination}
      />

      <DrawerWrapper open={open} onClose={toggleDrawer(false)}>
        <div>
          <Typography variant="h6" fontWeight="bold" fontSize={22}>
            Client Profile
          </Typography>
          <hr />
          {selectedItem ? (
            <>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  margin: '20px 0',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <p style={{ fontSize: '18px', fontWeight: 'bold' }}>
                    {selectedItem.firstName} {selectedItem.lastName}
                  </p>
                  <p style={{ fontSize: '14px', color: '#666' }}>{selectedItem.classification}</p>
                  <Button
                    variant="contained"
                    size="small"
                    sx={{
                      width: 'fit-content',
                      fontSize: '12px',
                      mt: 1,
                      paddingX: 2,
                      color: 'white !important',
                    }}
                  >
                    Edit Account
                  </Button>
                </div>
                <Avatar
                  alt={`${selectedItem.firstName} ${selectedItem.lastName}`}
                  src={selectedItem.image}
                  sx={{ width: 70, height: 70 }}
                />
              </div>

              <hr />

              <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
                {[
                  { label: 'Country', value: selectedItem.country },
                  { label: 'Evaluation', value: selectedItem.evaluation },
                  { label: 'No. Identity', value: selectedItem.idNumber },
                  { label: 'Pre-Cooperation', value: selectedItem.preCoop },
                  { label: 'Total Projects', value: selectedItem.totalProjects },
                ].map(({ label, value }, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontWeight: 500 }}>{label}</span>
                    <span style={{ color: '#333' }}>{value || '—'}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p style={{ marginTop: 20 }}>No client selected.</p>
          )}
        </div>

        <Button
          variant="contained"
          color="error"
          fullWidth
          sx={{
            marginTop: 4,
            fontWeight: 'bold',
            fontSize: '14px',
          }}
          onClick={() => setConfirmOpen(true)}
        >
          Delete Employee
        </Button>
      </DrawerWrapper>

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
