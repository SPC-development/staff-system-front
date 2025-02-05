import { cn } from '@/utils/utils';
import React, { ReactNode } from 'react';

interface HeadingProps {
  children: ReactNode;
  className?: string;
}

// 28px variants
export const H1 = ({ children, className = '' }: HeadingProps) => (
  <h1 className={cn('text-4xl font-bold font-inter', className)}>{children}</h1>
);

export const H2: React.FC<HeadingProps> = ({ children, className = '' }) => (
  <h2 className={cn('font-bold text-3xl', className)}>{children}</h2>
);

export const H3 = ({ children, className = '' }: HeadingProps) => (
  <h3 className={cn('font-inter text-xl font-bold leading-[22px]', className)}>{children}</h3>
);

export const H4 = ({ children, className = '' }: HeadingProps) => (
  <h4 className={cn('text-3xl font-normal', className)}>{children}</h4>
);

export const H5 = ({ children, className = '' }: HeadingProps) => (
  <h5 className={cn('text-[28px] font-light', className)}>{children}</h5>
);