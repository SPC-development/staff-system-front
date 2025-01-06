"use client";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  color?: 'primary';
  theme?: 'dark' | 'light';
  borderColor?: 'primary';
}

const Card: React.FC<CardProps> = ({
  children,
  color = 'primary',
  theme = 'light',
  borderColor,
}) => {
  const colorVariants = {
    primary: {
      dark: 'bg-primary-100 text-white-100',
      light: 'bg-primary-40 text-dark-100'
    },
  }

  const borderColorVariants = {
    primary: 'border-1 border-primary-100',
  }

  return (
    <div className={`py-gap-3 px-gap-4 rounded-xl ${colorVariants[color][theme]} ${borderColor ? borderColorVariants[borderColor] : ''}`}>
      {children}
    </div>

  );
};

export default Card;
