import React, { ReactNode } from "react";


//Main layout for all the employees dashboard pages

const EmployeesLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div>
      <h1>Employees Layout</h1>
      <div>{children}</div>
    </div>
  );
};

export default EmployeesLayout;
