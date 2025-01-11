"use client";

import { ButtonTypes, Colors } from "@/utils/types";
import { ReactNode } from "react";

interface ButtonProps {
  className?: string;
  type?: ButtonTypes;
  children: ReactNode;
  color?: Colors;
  onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({ children, onClick, className, type = "button", color = 'primary', }) => (
  <button
    type={type}
    onClick={onClick}
    className={`${className} w-full px-4 py-2 mt-10 text-white-default bg-${color}-dark rounded-md hover:bg-${color}-light`}
  >
    {children}
  </button>
);

export default Button;