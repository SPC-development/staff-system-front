"use client";
import { borderColorVariants, Colors, colorVariants } from "@/utils/types";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  color?: Colors;
  theme?: "dark" | "light";
  borderColor?: Colors;
  className?: string;
}

const Card: React.FC<CardProps> = ({
  children,
  color,
  theme,
  borderColor,
  className,
}) => {
  return (
    <div
      className={`py-gap-3 px-gap-4 rounded-xl ${className} ${
        theme && color ? colorVariants[color][theme] : ""
      } ${borderColor ? borderColorVariants[borderColor] : ""}`}
    >
      {children}
    </div>
  );
};

export default Card;
