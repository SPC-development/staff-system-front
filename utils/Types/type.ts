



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

export interface TextProps {
    children: React.ReactNode;
    weight?: FontWeight;
    size?: TextSize;
    className?: string;
}


// _-------------ui/Buttons-------------------


export interface FormButtonProps {
    children: ReactNode;
    onClick?: () => void;
    className?: string;
    type?: "button" | "submit" | "reset";
  }


export  interface ButtonProps {
    children: ReactNode;
    color?: 'primary';
    onClick: () => void;
  }
  
