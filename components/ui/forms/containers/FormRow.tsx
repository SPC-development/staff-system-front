import React, { ReactNode } from 'react';

interface FormRowProps {
  children: ReactNode;
  className?: string;
}

const FormRow: React.FC<FormRowProps> = ({ children, className = '' }) => (
  <div className={`relative flex flex-col ${className}`}>{children}</div>
);

export default FormRow;
