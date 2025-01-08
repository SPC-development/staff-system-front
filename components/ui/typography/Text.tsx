import { FontWeight, TextProps, TextSize } from '@/utils/Types/type';
import React from 'react';



const weightClasses: Record<FontWeight, string> = {
    light: 'font-light',
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold'
};

const sizeClasses: Record<TextSize, string> = {
    xs: 'text-xs',
    sm: 'text-sm',
    base: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
    '2xl': 'text-2xl'
};

const Text = ({
    children,
    weight = 'normal',
    size = 'base',
    className = '',
}: TextProps) => {
    const weightClass = weightClasses[weight];
    const sizeClass = sizeClasses[size];

    return (
        <p className={`${weightClass} ${sizeClass} ${className}`.trim()}>
            {children}
        </p>
    );
};

export default Text;