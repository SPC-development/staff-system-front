'use client';

import { TextSize } from '@/utils/types';
import React, { ReactNode } from 'react';

interface LabelProps {
  htmlFor: string;
  children: ReactNode;
  required?: boolean;
  className?: string;
  size?: TextSize;
}

const Label: React.FC<LabelProps> = ({
  htmlFor,
  children,
  required = false,
  className = '',
  size = '2xl',
}) => {
  return (
    <label
      htmlFor={htmlFor}
      className={`font-medium text-secondary-dark mb-2 text-left text-${size} ${className}`}
    >
      {children}
      {required && <span className="text-red-light ml-1">*</span>}
    </label>
  );
};

export default Label;
