import React from 'react';

type FontWeight = 'light' | 'normal' | 'medium' | 'semibold' | 'bold';
type TextSize = 'xs' | 'sm' | 'base' | 'lg';

interface TextProps {
    children: React.ReactNode;
    weight?: FontWeight;
    size?: TextSize;
}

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
    lg: 'text-lg'
};

const Text = ({
    children,
    weight = 'normal',
    size = 'base',
}: TextProps) => {
    const weightClass = weightClasses[weight];
    const sizeClass = sizeClasses[size];

    return (
        <p className={`${weightClass} ${sizeClass}`.trim()}>
            {children}
        </p>
    );
};

export default Text;