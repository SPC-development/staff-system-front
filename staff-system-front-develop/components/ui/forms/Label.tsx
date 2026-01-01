'use client';

import React, { ReactNode } from 'react';

interface LabelProps {
  htmlFor: string;
  children: ReactNode;
  required?: boolean;
  className?: string;
}

const Label: React.FC<LabelProps> = ({ htmlFor, children, required = false, className = '' }) => {
  return (
    <label htmlFor={htmlFor} className={`font-inter text-secondary-dark mb-2 ${className}`}>
      {children}
      {required && <span className="text-red-light ml-1">*</span>}
    </label>
  );
};

export default Label;
