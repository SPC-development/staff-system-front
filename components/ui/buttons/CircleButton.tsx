import { Colors, Variants } from "@/utils/types";
import React, { ReactNode } from "react";

interface CircleButtonProps {
  color?: Colors;
  variant?: Variants;
  children: ReactNode;
  onClick: () => void;
}

const CircleButton: React.FC<CircleButtonProps> = ({
  color = "primary",
  variant = "default",
  children,
  onClick,
}) => {
  return (
    <button
      className={`group w-8 h-8 rounded-full flex items-center justify-center border-1 border-${color}-${variant} hover:bg-primary-dark transition-all`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default CircleButton;
