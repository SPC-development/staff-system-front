"use client";
import { ReactNode } from "react";
import Button from "./Button";

interface IconButtonProps {
  children: ReactNode;
  icon: ReactNode;
  color?: 'primary';
  onClick: () => void;
}

const IconButton: React.FC<IconButtonProps> = ({
  children,
  icon,
  color = 'primary',
  onClick,
}) => {

  return (
    <Button 
      onClick={onClick}
      color={color}
    >
        {icon} { children}
    </Button>
  );
};

export default IconButton;
