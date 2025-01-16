import { FontWeight, TextSize } from '@/utils/types';
import React from 'react';

export interface TextProps {
    children: React.ReactNode;
    weight?: FontWeight;
    size?: TextSize;
    className?: string;
}

const Text: React.FC<TextProps>  = ({ children, weight = 'normal', size = 'base', className = '' }: TextProps) => (
    <p className={`font-${weight} text-${size} ${className}`}>
        {children}
    </p>
);

export default Text;