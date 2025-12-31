'use client';

import { Colors, Variants } from '@/utils/types';
import Card from './Card';

interface CardMdProps {
  title: string;
  description: string;
  color?: Colors;
  variant?: Variants;
  borderColor?: Colors;
}

const CardMd: React.FC<CardMdProps> = ({ title, description, color = 'primary', variant = 'light', borderColor }) => {
  const textColor = variant === 'light' ? 'dark' : 'white';

  return (
    <Card borderColor={borderColor} color={color} variant={variant}>
      <p
        className={`font-sans text-3xl font-semibold leading-9 text-left
          decoration-skip-ink pb-2 text-${textColor}-default`}
      >
        {title}
      </p>
      <p
        className={`font-inter text-2xl font-medium leading-7
        text-left text-${textColor}-default`}
      >
        {description}
      </p>
    </Card>
  );
};

export default CardMd;
