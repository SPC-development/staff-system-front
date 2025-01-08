import React from 'react';

interface TypographyProps {
    children: React.ReactNode;
    className?: string;
}


// B => Bold
// S => semibold
// M => medium
// R(Regular) => normal
// L => light




// 28px variants
export const H1B = ({ children, className = '' }: TypographyProps) => (
    <h1 className={`text-[30px]   font-bold ${className}`}>{children}</h1>
);
export const H1S = ({ children, className = '' }: TypographyProps) => (
    <h1 className={`text-[28px]   font-semibold ${className}`}>{children}</h1>
);

export const H1M = ({ children, className = '' }: TypographyProps) => (
    <h1 className={`text-[28px] font-medium ${className}`}>{children}</h1>
);

export const H1R = ({ children, className = '' }: TypographyProps) => (
    <h1 className={`text-[28px] font-normal ${className}`}>{children}</h1>
);

export const H1L = ({ children, className = '' }: TypographyProps) => (
    <h1 className={`text-[28px] font-light ${className}`}>{children}</h1>
);

// 24px variants

export const H2B = ({ children, className = '' }: TypographyProps) => (
    <h1 className={`text-[24px]   font-bold ${className}`}>{children}</h1>
);
export const H2S = ({ children, className = '' }: TypographyProps) => (
    <h2 className={`text-[24px] font-semibold ${className}`}>{children}</h2>
);

export const H2M = ({ children, className = '' }: TypographyProps) => (
    <h2 className={`text-[24px] font-medium ${className}`}>{children}</h2>
);

export const H2R = ({ children, className = '' }: TypographyProps) => (
    <h2 className={`text-[24px] font-normal ${className}`}>{children}</h2>
);

export const H2L = ({ children, className = '' }: TypographyProps) => (
    <h2 className={`text-[24px] font-light ${className}`}>{children}</h2>
);

// 20px variants

export const H3B = ({ children, className = '' }: TypographyProps) => (
    <h1 className={`text-[20px]   font-bold ${className}`}>{children}</h1>
);

export const H3S = ({ children, className = '' }: TypographyProps) => (
    <h3 className={`text-[20px] font-semibold ${className}`}>{children}</h3>
);

export const H3M = ({ children, className = '' }: TypographyProps) => (
    <h3 className={`text-[20px] font-medium ${className}`}>{children}</h3>
);

export const H3R = ({ children, className = '' }: TypographyProps) => (
    <h3 className={`text-[20px] font-normal ${className}`}>{children}</h3>
);

export const H3L = ({ children, className = '' }: TypographyProps) => (
    <h3 className={`text-[20px] font-light ${className}`}>{children}</h3>
);

// 18px variants

export const H4B = ({ children, className = '' }: TypographyProps) => (
    <h1 className={`text-[18px]   font-bold ${className}`}>{children}</h1>
);

export const H4S = ({ children, className = '' }: TypographyProps) => (
    <h4 className={`text-[18px] font-semibold ${className}`}>{children}</h4>
);

export const H4M = ({ children, className = '' }: TypographyProps) => (
    <h4 className={`text-[18px] font-medium ${className}`}>{children}</h4>
);

export const H4R = ({ children, className = '' }: TypographyProps) => (
    <h4 className={`text-[18px] font-normal ${className}`}>{children}</h4>
);

export const H4L = ({ children, className = '' }: TypographyProps) => (
    <h4 className={`text-[18px] font-light ${className}`}>{children}</h4>
);

// 14px variants
export const H5B = ({ children, className = '' }: TypographyProps) => (
    <h1 className={`text-[14px]   font-bold ${className}`}>{children}</h1>
);

export const H5S = ({ children, className = '' }: TypographyProps) => (
    <h5 className={`text-[14px] font-semibold ${className}`}>{children}</h5>
);

export const H5M = ({ children, className = '' }: TypographyProps) => (
    <h5 className={`text-[14px] font-medium ${className}`}>{children}</h5>
);

export const H5R = ({ children, className = '' }: TypographyProps) => (
    <h5 className={`text-[14px] font-normal ${className}`}>{children}</h5>
);

export const H5L = ({ children, className = '' }: TypographyProps) => (
    <h5 className={`text-[14px] font-light ${className}`}>{children}</h5>
);