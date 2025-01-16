"use client";

import { Colors, Variants } from "@/utils/types";
import Card from "./Card";

interface CardMdProps {
  title: string;
  description: string;
  color?: Colors;
  variant?: Variants;
  borderColor?: Colors;
}

const CardMd: React.FC<CardMdProps> = ({
  title,
  description,
  color = "primary",
  variant = "light",
  borderColor,
}) => {
  const baseClasses = `transition-all duration-300 ease-in-out p-4 rounded-lg`;
  const hoverClasses = `hover:bg-${color}-dark hover:text-${variant}-default`;
  const textColor = variant === 'light' ? 'dark' : 'white';

  return (
    <Card
      borderColor={borderColor}
      color={color}
      variant={variant}
      className={`${baseClasses} ${hoverClasses}`}
    >
      <p
        className={`font-sans text-3xl font-semibold leading-9 text-left decoration-skip-ink pb-2 text-${textColor}-default`}
      >
        {title}
      </p>
      <p className={`font-inter text-2xl font-medium leading-7 text-left text-${textColor}-default`}>
        {description}
      </p>
    </Card>
  );
};

export default CardMd;
