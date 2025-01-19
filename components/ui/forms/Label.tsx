'use client';

import React, { ReactNode } from 'react';

interface LabelProps {
  htmlFor: string;
  children: ReactNode;
  required?: boolean;
}

const Label: React.FC<LabelProps> = ({
  htmlFor,
  children,
  required = false,
}) => {
  return (
    <label
      htmlFor={htmlFor}
      className="font-inter text-secondary-dark mb-2 ml-1"
    >
      {children}
      {required && <span className="text-red-light ml-1">*</span>}
    </label>
  );
};

export default Label;
