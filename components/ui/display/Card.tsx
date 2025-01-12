"use client";

import { Colors, Variants } from "@/utils/types";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  color?: Colors;
  variant?: Variants;
  borderColor?: Colors;
  className?: string;
}

const Card: React.FC<CardProps> = ({
  children,
  color = "primary",
  variant = "light",
  borderColor,
  className,
}) => {
  return (
    <div
      className={`py-gap-3 px-gap-4 rounded-xl bg-${color}-${variant} ${className} ${
        borderColor ? `border-${color}-default` : ""
      }`}
    >
      {children}
    </div>
  );
};

export default Card;
