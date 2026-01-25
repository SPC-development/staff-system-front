import { classNames } from '@/utils/utils';
import React, { ReactNode } from 'react';

interface FormRowProps {
  children: ReactNode;
  className?: string;
}

const FormRow: React.FC<FormRowProps> = ({ children, className = '' }) => (
  <div className={classNames(`relative flex flex-col mt-4`, className)}>{children}</div>
);

export default FormRow;
