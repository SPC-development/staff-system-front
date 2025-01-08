// Text.tsx
import React from 'react';

interface TextProps {
    children: React.ReactNode;
    className?: string;
}

// B => Bold
// S => semibold
// M => medium
// R(Regular) => normal
// L => light


// Lg => large Text
// Md => Medium Text
// Sm => Small Text
// Xs => Extra Small Text

// Large Text (lg) variants



export const TextLgB = ({ children, className = '' }: TextProps) => (
    <p className={`text-lg font-bold ${className}`}>{children}</p>
);
// SemiBold  
export const TextLgS = ({ children, className = '' }: TextProps) => (
    <p className={`text-lg font-semibold ${className}`}>{children}</p>
);
// Medium
export const TextLgM = ({ children, className = '' }: TextProps) => (
    <p className={`text-lg font-medium ${className}`}>{children}</p>
);
// Regular
export const TextLgR = ({ children, className = '' }: TextProps) => (
    <p className={`text-lg font-normal ${className}`}>{children}</p>
);
// Light
export const TextLgL = ({ children, className = '' }: TextProps) => (
    <p className={`text-lg font-light ${className}`}>{children}</p>
);

// Medium Text (base) variants
export const TextMdB = ({ children, className = '' }: TextProps) => (
    <p className={`text-base font-bold ${className}`}>{children}</p>
);

export const TextMdS = ({ children, className = '' }: TextProps) => (
    <p className={`text-base font-semibold ${className}`}>{children}</p>
);

export const TextMdM = ({ children, className = '' }: TextProps) => (
    <p className={`text-base font-medium ${className}`}>{children}</p>
);

export const TextMdR = ({ children, className = '' }: TextProps) => (
    <p className={`text-base font-normal ${className}`}>{children}</p>
);

export const TextMdL = ({ children, className = '' }: TextProps) => (
    <p className={`text-base font-light ${className}`}>{children}</p>
);

// Small Text (sm) variants

export const TextSmB = ({ children, className = '' }: TextProps) => (
    <p className={`text-sm font-bold ${className}`}>{children}</p>
);


export const TextSmS = ({ children, className = '' }: TextProps) => (
    <p className={`text-sm font-semibold ${className}`}>{children}</p>
);

export const TextSmM = ({ children, className = '' }: TextProps) => (
    <p className={`text-sm font-medium ${className}`}>{children}</p>
);

export const TextSmR = ({ children, className = '' }: TextProps) => (
    <p className={`text-sm font-normal ${className}`}>{children}</p>
);

export const TextSmL = ({ children, className = '' }: TextProps) => (
    <p className={`text-sm font-light ${className}`}>{children}</p>
);

// Extra Small Text (xs) variants

export const TextXsB = ({ children, className = '' }: TextProps) => (
    <p className={`text-xs font-bold ${className}`}>{children}</p>
);


export const TextXsS = ({ children, className = '' }: TextProps) => (
    <p className={`text-xs font-semibold ${className}`}>{children}</p>
);

export const TextXsM = ({ children, className = '' }: TextProps) => (
    <p className={`text-xs font-medium ${className}`}>{children}</p>
);

export const TextXsR = ({ children, className = '' }: TextProps) => (
    <p className={`text-xs font-normal ${className}`}>{children}</p>
);

export const TextXsL = ({ children, className = '' }: TextProps) => (
    <p className={`text-xs font-light ${className}`}>{children}</p>
);