'use client';

import React, { ReactNode } from 'react';
import { FontWeight, TextSize } from '@/utils/types';

interface LabelProps {
  htmlFor: string;
  weight?: FontWeight;
  size?: TextSize;
  className?: string;
  required?: boolean;
  children: ReactNode;
}

const Label: React.FC<LabelProps> = ({
  htmlFor,
  weight = 'normal',
  size = 'base',
  className = '',
  required = false,
  children,
}) => {
  return (
    <label
      htmlFor={htmlFor}
      className={`font-inter text-secondary-dark mb-2 ml-1 font-${weight} text-${size} ${className}`}
    >
      {children}
      {required && <span className="text-red-light ml-1">*</span>}
    </label>
  );
};

export default Label;
