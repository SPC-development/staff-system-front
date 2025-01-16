'use client';

import { Colors, Variants } from '@/utils/types';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  color?: Colors;
  variant?: Variants;
  borderColor?: Colors;
  className?: string;
}

const Card: React.FC<CardProps> = ({
  children,
  color = 'primary',
  variant = 'light',
  borderColor,
  className = '',
}) => {
  return (
    <div
      className={`py-gap-3 px-gap-4 rounded-xl ${className} bg-${color}-${variant}  ${
        borderColor ? `border-1 border-${borderColor}-default` : ''
      }`}
    >
      {children}
    </div>
  );
};

export default Card;
