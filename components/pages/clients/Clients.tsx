'use client';
import React, { useMemo, useState, useEffect } from 'react';
import Card from '@/components/ui/display/Card';
import IconButton from '@/components/ui/buttons/IconButton';
import Table from '@/components/ui/display/Table';
import NextIcon from '@mui/icons-material/ArrowForwardIos';
import CardUser from '@/components/ui/display/CardUser';
import { CLIENTS } from '@/mock/Clients';
import { TextInput } from '@/components/ui/forms';
import PageHeader from '@/components/ui/navigation/PageHeader';
import {
  Avatar,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Drawer,
  MenuItem,
  Select,
} from '@mui/material';
import Client from '@/interfaces/Client';

const PAGE_SIZE = 10;
const ClientPage = () => {
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [open, setOpen] = useState(false);
  const toggleDrawer = (value: boolean) => () => {
    setOpen(value);
  };
  const [confirmOpen, setConfirmOpen] = useState(false);
  const handleDelete = () => {
    console.log('Employee deleted:', selectedItem);
    setConfirmOpen(false);
    setOpen(false);
  };
  const [value, setValue] = useState('all');

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: PAGE_SIZE,
  });
  const [nameFilter, setNameFilter] = useState('');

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
          return <span style={{ color: 'green', fontWeight: 'bold' }}>{preCoopValue}</span>;
        },
      },
      {
        id: 'actions',
        size: 100,
        header: '',
        accessorKey: 'actions',
        cell: ({ row }: { row: { original: any } }) => (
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

  return (
    <Card color="white" className="mt-8 mb-8 flex flex-col gap-12">
      <div className="flex justify-between">
        <PageHeader title="Total clients" />
        <div className="mt-10 flex gap-4">
          <Select
            labelId="example-select-label"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            variant="outlined"
            displayEmpty
            sx={{
              height: 40,
              minWidth: 150,
              backgroundColor: 'white',
            }}
          >
            <MenuItem value="all">All</MenuItem>
            <MenuItem value="individual">Individual</MenuItem>
            <MenuItem value="company">Company</MenuItem>
            <MenuItem value="VIP">VIP</MenuItem>
          </Select>

          <Button
            color="primary"
            variant="contained"
            sx={{
              height: 40,
              minWidth: 150,
              color: 'white !important',
            }}
          >
            New Client
          </Button>
        </div>
      </div>

      <Table
        columns={columns}
        data={paginatedData}
        pageCount={pageCount}
        onPaginationChange={setPagination}
        pagination={pagination}
      />
      <Drawer anchor="right" open={open} onClose={toggleDrawer(false)}>
        <div
          style={{
            width: 350,
            padding: 24,
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <h2 style={{ fontSize: '22px', fontWeight: 'bold', marginBottom: 10 }}>Client Profile</h2>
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
        </div>
        <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
          <DialogTitle>Delete Employee</DialogTitle>
          <DialogContent>
            <DialogContentText>
              Are you sure you want to delete employee profile? This action cannot be undone!{' '}
            </DialogContentText>
          </DialogContent>
          <DialogActions style={{ display: 'flex', gap: '20px' }}>
            <Button onClick={() => setConfirmOpen(false)} color="primary">
              Cancel
            </Button>
            <Button onClick={handleDelete} color="error" variant="contained">
              Yes, Delete
            </Button>
          </DialogActions>
        </Dialog>
      </Drawer>
    </Card>
  );
};
export default ClientPage;
