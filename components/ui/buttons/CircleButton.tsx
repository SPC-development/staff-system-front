import React, { ReactNode } from "react";

interface CircleButtonProps {
  color: 'primary';
  children: ReactNode;
  onClick: () => void
}


const CircleButton: React.FC<CircleButtonProps> = ({color, children, onClick}) => {
  const colorVariants = {
    primary: 'border-primary-100',
  }

  return (
    <button 
      className={`w-12 h-12 rounded-full flex items-center justify-center border-2  ${colorVariants[color]}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default CircleButton;
