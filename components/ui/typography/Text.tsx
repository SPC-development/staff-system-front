import React from 'react';
import { FontWeight, TextSize } from '@/utils/types';
import { cn } from '@/utils/utils';
export interface TextProps {
  children: React.ReactNode;
  weight?: FontWeight;
  size?: number | TextSize;
  className?: string;
}

const Text: React.FC<TextProps> = ({ children, weight = 'normal', size = 24, className = '' }: TextProps) => {
  const sizeInPx =
    typeof size === 'number'
      ? size
      : size === 'xs'
        ? 12
        : size === 'sm'
          ? 14
          : size === 'base'
            ? 16
            : size === 'lg'
              ? 18
              : size === 'xl'
                ? 20
                : size === '2xl'
                  ? 24
                  : 24;
  return (
    <p
      className={cn(className)}
      style={{
        fontWeight: weight,
        fontSize: `${sizeInPx}px`,
      }}
    >
      {children}
    </p>
  );
};

export default Text;
