'use client';

import { borderWidth, ButtonTypes, Colors, FontWeight, TextSize, Variants } from '@/utils/types';
import { ReactNode, MouseEvent } from 'react';

export interface ButtonProps {
  type?: ButtonTypes;
  children?: ReactNode;
  disabled?: boolean;
  width?: 'fit' | 'medium' | 'full';
  bgColor?: Colors;
  bgVariant?: Variants;
  textColor?: Colors;
  textSize?: TextSize;
  textWeight?: FontWeight;
  borderColor?: Colors;
  borderWidth?: borderWidth;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void; // Fix: Add event parameter
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  type = 'button',
  children = <></>,
  onClick,
  disabled = false,
  width = 'medium',
  bgColor = 'primary',
  bgVariant = 'dark',
  textColor = 'white',
  textSize = 'xl',
  textWeight = 'medium',
  borderColor = 'secondary',
  borderWidth = 'none',
  className = '',
}: ButtonProps) => {
  const defaultClassName = `w-${width} px-gap-4 py-2 text-${textSize} font-${textWeight} rounded-md text-${textColor}-default bg-${bgColor}-${bgVariant} border-${borderColor}-default border-${borderWidth}`;
  const disabledClassName = ' disabled:cursor-not-allowed disabled:bg-secondary-default disabled:text-white-default';
  const hoverClassName = ' hover:bg-secondary-default hover:text-white-default';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={defaultClassName + disabledClassName + hoverClassName + ' ' + className}
    >
      {children}
    </button>
  );
};

export default Button;
