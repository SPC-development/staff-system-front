"use client";

import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  color?: "primary";
  className?: string;
  onClick: () => void;
}

const Button: React.FC<ButtonProps> = ({
  children,
  color = "primary",
  onClick,
}) => {
  const colorVariants = {
    primary: "text-white-100 bg-blue-dark-20 hover:bg-blue-dark",
  };

  return (
    <button
      className={`flex items-center justify-center gap-3 text-2xl font-semibold py-2 px-gap-23 rounded-lg transition-all ${colorVariants[color]}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
