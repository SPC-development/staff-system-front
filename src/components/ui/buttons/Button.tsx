import React from "react";

type ButtonProps = {
  nameButton: string;
};

const Button: React.FC<ButtonProps> = ({ nameButton }) => {
  return (
    <button className="font-inter text-2xl font-semibold bg-custom-azure-blue text-white w-full py-3 rounded-xl	">
      {nameButton}
    </button>
  );
};

export default Button;
