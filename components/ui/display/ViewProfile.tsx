'use client';

import React from 'react';
import { Drawer, IconButton, Button, Avatar, Typography, Divider } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

type ViewProfileProps = {
  open: boolean;
  onClose: () => void;
  width?: number;
  title: string;
  name: string;
  subtitle?: string;
  image?: string;
  data: { label: string; value: string | number | React.ReactNode }[];
  onEdit?: () => void;
  onDelete?: () => void;
};

const ViewProfile: React.FC<ViewProfileProps> = ({
  open,
  onClose,
  width = 350,
  title,
  name,
  subtitle,
  image,
  data,
  onEdit,
  onDelete,
}) => {
  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <div
        style={{
          width,
          padding: 24,
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" fontWeight="bold" fontSize={22}>
            {title}
          </Typography>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </div>

        <Divider style={{ margin: '16px 0' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <Typography style={{ fontSize: '18px', fontWeight: 'bold' }}>{name}</Typography>
            <Typography style={{ fontSize: '14px', color: '#666' }}>{subtitle}</Typography>

            {onEdit && (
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
                onClick={onEdit}
              >
                Edit Account
              </Button>
            )}
          </div>

          <Avatar alt={name} src={image} sx={{ width: 70, height: 70 }} />
        </div>

        <Divider />

        <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 16, flex: 1 }}>
          {data.map(({ label, value }, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 500 }}>{label}</span>
              <span style={{ color: '#333' }}>{value || '—'}</span>
            </div>
          ))}
        </div>

        {onDelete && (
          <Button
            variant="outlined"
            color="error"
            fullWidth
            sx={{ marginTop: 4, fontWeight: 'bold', fontSize: '14px' }}
            onClick={onDelete}
          >
            Delete Employee
          </Button>
        )}
      </div>
    </Drawer>
  );
};

export default ViewProfile;
