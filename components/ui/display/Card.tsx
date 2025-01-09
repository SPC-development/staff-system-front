"use client";
import { bgColorClasses, Colors, Variants } from "@/utils/colors";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  color?: Colors;
  variant?: Variants;
  borderColor?: Colors;
}

const Card: React.FC<CardProps> = ({
  children,
  color = 'primary',
  variant = 'light',
  borderColor,
}) => {

  return (
    <div className={`py-gap-3 px-gap-4 rounded-xl bg-${color}-${variant}  ${borderColor ? `border-${color}-default` : ''}`}>
      {children}
    </div>
  );
};

export default Card;
