import { classNames } from '@/utils/utils';
import React, { ReactNode } from 'react';

interface FormRowProps {
  children: ReactNode;
  className?: string;
}

const FormRow: React.FC<FormRowProps> = ({ children, className = '' }) => (
  <div className={classNames(`relative flex flex-col ml-1 mt-9`, className)}>{children}</div>
);

export default FormRow;
