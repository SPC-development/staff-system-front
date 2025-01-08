"use client";

import Card from "./Card";

interface CardMdProps {
  title: string;
  description: string;
  color?: 'primary';
  theme?: 'dark' | 'light';
  borderColor?: 'primary';
}

const CardMd: React.FC<CardMdProps> = ({
  title,
  description,
  color = 'primary',
  theme = 'light',
  borderColor,
}) => {

  return (
    <Card borderColor={borderColor} color={color} theme={theme}>
      <p
        className={`font-sans text-2xl font-semibold leading-9 tracking-wide text-left decoration-skip-ink`}
      >
        {title}
      </p>
      <p
        className={`font-inter text-xl font-medium leading-[30px] tracking-wider text-left`}
      >
        {description}
      </p>
    </Card>
  );
};

export default CardMd;
