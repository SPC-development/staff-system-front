"use client";

import Card from "./Card";

interface CardMdProps {
  title: string;
  description: string;
  color?: "primary";
  theme?: "dark" | "light";
  borderColor?: "primary";
}

const CardMd: React.FC<CardMdProps> = ({
  title,
  description,
  color = "primary",
  theme = "light",
  borderColor,
}) => {
  return (
    <Card borderColor={borderColor} color={color} theme={theme}>
      <p
        className={`font-sans text-3xl font-semibold leading-9 tracking-wide text-left decoration-skip-ink pb-2`}
      >
        {title}
      </p>
      <p
        className={`font-inter text-2xl font-medium leading-7 tracking-wider text-left`}
      >
        {description}
      </p>
    </Card>
  );
};

export default CardMd;
