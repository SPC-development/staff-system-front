import React from "react";

type ErrorsProps ={
  errorMassage: string
}

const AuthErrorMessage: React.FC<ErrorsProps> = ({errorMassage}) => {
  return (
    <span className="block px-8 py-4 text-center text-custom-light-coral">
      {errorMassage}
    </span>
  );
};

export default AuthErrorMessage;
