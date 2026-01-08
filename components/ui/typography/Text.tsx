import React from 'react';
import { FontWeight, TextSize } from '@/utils/types';
export interface ITextProps {
  children: React.ReactNode;
  weight?: FontWeight;
  size?: TextSize;
  className?: string;
}

const Text = ({ children, weight = 'normal', size = 'base', className = '' }: ITextProps) => (
  <p className={`font-${weight} text-${size} ${className}`}>{children}</p>
);

export default Text;
