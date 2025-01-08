"use client";

import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  color?: 'primary';
  onClick: () => void;
}

const Button: React.FC<ButtonProps> = ({
  children,
  color = 'primary',
  onClick,
}) => {
  const colorVariants = {
    primary: 'text-white-100 bg-primary-100 hover:bg-primary-60',
  }

  return (
    <button
      className={`flex items-center justify-center gap-3 text-2xl font-semibold py-2 px-[23px] rounded-lg ${colorVariants[color]}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
