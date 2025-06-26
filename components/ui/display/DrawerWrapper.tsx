'use client';
import React from 'react';
import { Drawer } from '@mui/material';

type DrawerWrapperProps = {
  open: boolean;
  onClose: () => void;
  width?: number;
  children: React.ReactNode;
};

const DrawerWrapper: React.FC<DrawerWrapperProps> = ({ open, onClose, width = 350, children }) => {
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
        {children}
      </div>
    </Drawer>
  );
};

export default DrawerWrapper;
