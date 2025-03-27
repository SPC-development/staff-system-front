'use client';
import { Variants } from '@/utils/types';
import { classNames } from '@/utils/utils';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  color?: string;
  variant?: Variants;
  borderColor?: string;
  className?: string;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({
  children,
  color = 'primary',
  variant = 'light',
  borderColor,
  className = '',
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={classNames(
        `py-gap-3 px-gap-4 rounded-xl bg-${color}-${variant}  ${borderColor ? `border-1 border-${borderColor}-default` : ''}`,
        className
      )}
    >
      {children}
    </div>
  );
};

export default Card;
