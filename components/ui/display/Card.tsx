"use client";
import { Colors } from "@/utils/types";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  color?: Colors;
  theme?: "dark" | "light";
  borderColor?: Colors;
}

const Card: React.FC<CardProps> = ({ children, color, theme, borderColor }) => {
  const colorVariants = {
    primary: {
      dark: "bg-primary-100 text-white-100",
      light: "bg-primary-40 text-dark-100",
    },
    orange: {
      dark: "bg-orange-dark text-white-100",
      light: "bg-orange-lightest text-dark-100",
    },
    red: {
      dark: "bg-red-dark text-white-100",
      light: "bg-red-lighter text-dark-100",
    },
    yellow: {
      dark: "bg-yellow-dark text-white-100",
      light: "bg-yellow-lighter text-dark-100",
    },
  };

  const borderColorVariants = {
    primary: "border-1 border-primary-100",
    orange: "border-1 border-orange-dark",
    red: "border-1 border-red-dark",
    yellow: "border-1 border-yellow-400",
  };

  return (
    <div
      className={`py-gap-3 px-gap-4 rounded-xl ${
        theme && color ? colorVariants[color][theme] : ""
      } ${borderColor ? borderColorVariants[borderColor] : ""}`}
    >
      {children}
    </div>
  );
};

export default Card;
