'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Button, { ButtonProps } from './Button';

// Create a type that extends ButtonProps but replaces onClick with href
interface NavigationButtonProps extends Omit<ButtonProps, 'onClick'> {
  href: string;
  onClick?: () => void; // Optional custom onClick
}

const NavigationButton: React.FC<NavigationButtonProps> = ({ href, onClick, children, ...buttonProps }) => {
  const router = useRouter();

  const handleNavigation = (e: React.MouseEvent) => {
    e.preventDefault();

    // Call custom onClick if provided
    if (onClick) {
      onClick();
    }

    // Navigate to the href
    router.push(href);
  };

  return (
    <Button onClick={handleNavigation} {...buttonProps}>
      {children}
    </Button>
  );
};

export default NavigationButton;
