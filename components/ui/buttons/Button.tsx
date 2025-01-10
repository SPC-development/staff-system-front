"use client";

import { FormButtonProps } from "@/utils/Types/type";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  color?: 'primary';
  onClick: () => void;
}



const Button: React.FC<ButtonProps> = ({
  children,
  color = 'primary',
  onClick,
}) => {
  const colorVariants = {
    primary: 'text-white-100 bg-primary-100 hover:bg-primary-60',
  }

  return (
    <button
      className={`flex items-center justify-center gap-3 text-2xl font-semibold py-2 px-gap-23 rounded-lg ${colorVariants[color]}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};


const FormButton: React.FC<FormButtonProps> = ({ children, onClick, className = "", type = "button" }) => (
  <button
    type={type}
    onClick={onClick}
    className={`${className} w-full px-4 py-2 mt-10 text-white-100  bg-sub-sub-primary-100 rounded-md hover:bg-primary-100`}
  >
    {children}
  </button>
);


export { Button, FormButton };