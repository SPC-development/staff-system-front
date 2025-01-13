"use client";
import { ReactNode } from "react";
import { Button } from "./Button";
import { Colors } from "@/utils/types";

interface IconButtonProps {
  children: ReactNode;
  icon: ReactNode;
  color?: Colors;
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
