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
      <div className="flex flex-col justify-between h-full p-6" style={{ width }}>
        <div className="flex justify-between items-center">
          <Typography variant="h6" fontWeight="bold" fontSize={22}>
            {title}
          </Typography>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </div>

        <Divider style={{ margin: '16px 0' }} />

        <div className="flex justify-between items-center mb-5">
          <div className="flex flex-col gap-[6px]">
            <Typography variant="body1" className="!text-[18px] !font-bold !leading-normal">
              {name}
            </Typography>
            <Typography variant="body2" className="!text-[14px] !text-[#666]">
              {subtitle}
            </Typography>
            {onEdit && (
              <Button
                variant="contained"
                color="primary"
                size="small"
                onClick={onEdit}
                sx={{ color: '#fff' }}
                className="w-fit text-[12px] mt-1 px-4 normal-case"
              >
                Edit Account
              </Button>
            )}
          </div>

          <Avatar alt={name} src={image} className="w-[70px] h-[70px]" />
        </div>

        <Divider />

        <div className="mt-5 flex flex-col gap-4 flex-1">
          {data.map(({ label, value }, i) => (
            <div key={i} className="flex justify-between">
              <Typography variant="body2" className="font-medium">
                {label}
              </Typography>
              <Typography variant="body2" className="text-[#333]">
                {value || '—'}
              </Typography>
            </div>
          ))}
        </div>

        {onDelete && (
          <Button
            variant="outlined"
            color="error"
            fullWidth
            className="mt-4 font-bold text-[14px] normal-case"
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
