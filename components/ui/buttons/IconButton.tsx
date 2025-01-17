"use client";
import { ReactNode } from "react";
import { Colors, Variants } from "@/utils/types";
import Button from "./Button";

interface IconButtonProps {
  children: ReactNode;
  icon: ReactNode;
  color?: Colors;
  variant?: Variants;
  className?: string;
  onClick?: () => void;
}

const IconButton: React.FC<IconButtonProps> = ({
  children,
  icon,
  color = 'primary',
  variant = 'dark',
  className = '',
  onClick = () => {},
}) => {

  return (
    <Button
      onClick={onClick}
      color={color}
      variant={variant}
      className={className}
    >
        {icon} { children}
    </Button>
  );
};

export default IconButton;
