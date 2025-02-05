import { Colors, Variants } from '@/utils/types';
import React from 'react';

interface DividerProps {
  className?: string;
  color?: Colors;
  variant?: Variants;
}

export const Divider: React.FC<DividerProps> = ({ className = '', color = 'secondary', variant = 'default' }) => (
  <hr
    className={className}
    style={{
      borderTop: '1px solid',
      borderColor: `var(--${color}-${variant})`,
    }}
  />
);
