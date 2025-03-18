'use client';

import React from 'react';
import { Modal as MyModal } from '@mui/material';
import { Variants } from '@/utils/types';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children?: React.ReactNode;
  color?: string;
  variant?: Variants;
  borderColor?: string;
  className?: string;
}
const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  children,
  color = 'primary',
  variant = 'light',
  borderColor,
  className = '',
}) => {
  return (
    <MyModal open={open} onClose={onClose}>
      <div
        className={`py-gap-3 px-gap-4 rounded-xl bg-${color}-${variant}  ${borderColor ? `border-1 border-${borderColor}-default` : ''} ${className}`}
      >
        {children}
      </div>
    </MyModal>
  );
};

export default Modal;
