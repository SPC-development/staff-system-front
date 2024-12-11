import React from "react";

type AuthButtonProps = {
  nameButton: string;
};

const AuthButton: React.FC<AuthButtonProps> = ({ nameButton }) => {
  return (
    <button className="font-inter text-2xl font-semibold bg-custom-azure-blue text-white w-full py-3 rounded-xl	">
      LOGIN IN
    </button>
  );
};

export default AuthButton;
