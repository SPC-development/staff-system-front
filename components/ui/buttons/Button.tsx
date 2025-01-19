'use client';

import { ButtonTypes, Colors, Variants } from '@/utils/types';
import { ReactNode } from 'react';

interface ButtonProps {
  className?: string;
  type?: ButtonTypes;
  children: ReactNode;
  color?: Colors;
  variant?: Variants;
  onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  className,
  type = 'button',
  color = 'primary',
  variant = 'dark',
}) => (
  <button
    type={type}
    onClick={onClick}
    className={`w-full px-4 py-2 text-white-default text-2xl font-bold bg-${color}-${variant} rounded-md hover:bg-secondary-default ${className}`}
  >
    {children}
  </button>
);

export default Button;
