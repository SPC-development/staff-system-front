"use client";

import { Colors } from "@/utils/types";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  color?: Colors;
  onClick: () => void;
}

const Button: React.FC<ButtonProps> = ({
  children,
  color = 'primary',
  onClick,
}) => {

  return (
    <button
      className={`flex items-center justify-center gap-3 text-2xl font-semibold py-2 px-gap-23 rounded-lg text-white-default bg-${color}-dark`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
