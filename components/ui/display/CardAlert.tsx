'use client';

import { Colors, Variants } from '@/utils/types';
import Card from './Card';
import { ReactNode } from 'react';
import Button from '../buttons/Button';
import ClearIcon from '@mui/icons-material/Clear';

interface CardAlertProps {
  title: string;
  description: string;
  color?: Colors;
  variant?: Variants;
  borderColor?: Colors;
  icon?: ReactNode;
  buttonTitle?: string;
  onClose: () => void;
}

const CardAlert: React.FC<CardAlertProps> = ({
  icon,
  title,
  description,
  color = 'primary',
  variant = 'light',
  borderColor,
  buttonTitle,
  onClose,
}) => {
  const textColor = variant === 'light' ? 'dark' : 'white';

  return (
    <div className="p-6">
      <div className="absolute right-4 top-4 cursor-pointer">
        <ClearIcon className="text-red-default hover:text-green-500" onClick={onClose} />
      </div>
      <Card
        borderColor={borderColor}
        color={color}
        variant={variant}
        className="h-full min-h-[200px] flex flex-col items-center justify-center text-center p-6 relative"
      >
        {icon}
        <p className={`font-sans text-3xl font-semibold  pb-4 text-center text-${textColor}-default `}>{title}</p>
        <p className={`font-sans text-xl font-normal  text-center text-${textColor}-default pb-4 leading-tight`}>
          {description}
        </p>
        <Button width="full">{buttonTitle}</Button>
      </Card>
    </div>
  );
};

export default CardAlert;
