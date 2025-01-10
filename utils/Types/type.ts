



// ----------------Typography---------------

import { ReactNode } from "react";

// ---Headings---
export interface HeadingProps {
    children: React.ReactNode;
    className?: string;
}


// ---Text---
export type FontWeight = 'light' | 'normal' | 'medium' | 'semibold' | 'bold';
export type TextSize = 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl';

export type ButtonTypes = "button" | "submit" | "reset";

export interface TextProps {
    children: React.ReactNode;
    weight?: FontWeight;
    size?: TextSize;
    className?: string;
}


