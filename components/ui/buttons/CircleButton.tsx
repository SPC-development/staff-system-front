"use client";

import { Colors, Variants } from "@/utils/types";
import React, { ReactNode } from "react";

interface CircleButtonProps {
  color?: Colors;
  variant?: Variants;
  children: ReactNode;
  onClick: () => void;
}


const CircleButton: React.FC<CircleButtonProps> = ({
  color = 'primary',
  variant = 'default',
  children, onClick
}) => {

  return (
    <button 
      className={`w-12 h-12 rounded-full flex items-center justify-center border-2 border-${color}-${variant} hover:bg-${color}-dark transition-all`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default CircleButton;
