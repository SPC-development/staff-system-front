import React, { ReactNode } from "react";


//Main layout for all the authentication pages

const AuthLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div>
      <h1>Authentication Layout</h1>
      <div>{children}</div>
    </div>
  );
};

export default AuthLayout;
