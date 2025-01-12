
import { Colors, Variants } from '@/utils/types';
import React from 'react';

interface DividerProps {
    className?: string;
    color?: Colors;
    variant?: Variants;
}

export const Divider: React.FC<DividerProps> = ({
     className = '',
     color = 'secondary',
     variant = 'default'
    }) => (
        <hr className={`border-t border-${color}-${variant} ${className}`} />
    );