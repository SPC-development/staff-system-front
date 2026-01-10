'use client';

import Button, { ButtonProps } from '@/components/atoms/Button';
import { ReactNode } from 'react';

interface IconButtonProps extends ButtonProps {
  icon: ReactNode;
  iconPosition?: 'right' | 'left';
}

const IconButton: React.FC<IconButtonProps> = ({
  children = <></>,
  icon,
  iconPosition = 'left',
  width = 'fit',
  bgColor = 'primary',
  bgVariant = 'default',
  textColor = 'white',
  textSize = 'xl',
  textWeight = 'medium',
  borderColor = 'secondary',
  borderWidth = 'none',
  className = '',
  onClick,
  disabled = false,
}: IconButtonProps) => {
  return (
    <Button
      width={width}
      bgColor={bgColor}
      bgVariant={bgVariant}
      textColor={textColor}
      textSize={textSize}
      textWeight={textWeight}
      borderColor={borderColor}
      borderWidth={borderWidth}
      onClick={onClick}
      disabled={disabled}
      className={className}
    >
      <div
        className={`flex flex-row items-center justify-center gap-1 ${iconPosition == 'right' ? 'flex-row-reverse' : 'flex-row'}`}
      >
        {icon} {children}
      </div>
    </Button>
  );
};

export default IconButton;
