"use client";
import React, { ReactNode } from "react";

interface CircleButtonProps {
  color: "primary";
  children: ReactNode;
  onClick: () => void;
}

const CircleButton: React.FC<CircleButtonProps> = ({
  color,
  children,
  onClick,
}) => {
  const colorVariants = {
    primary: "blue-dark-20",
  };

  return (
    <button
      className={`group w-8 h-8 rounded-full flex items-center justify-center border-1 transition-all hover:bg-${colorVariants[color]} border-${colorVariants[color]}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default CircleButton;
