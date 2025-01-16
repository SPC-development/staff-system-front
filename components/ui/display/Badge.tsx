'use client';
import { Colors, Variants } from '@/utils/types';
import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  bgColor?: Colors;
  textColor?: Colors;
  variant?: Variants;
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({
  children,
  bgColor = 'primary',
  textColor = 'primary',
  variant = 'light',
  className = '',
}) => {
  return (
    <span
      className={`${className} text-${textColor}-default bg-${bgColor}-${variant} font-semibold rounded-default py-1 px-2 text-medium flex items-center`}
    >
      {children}
    </span>
  );
};

export default Badge;
