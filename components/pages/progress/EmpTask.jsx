import React from "react";
import { Avatar } from "@mui/material";
import Button from "@/components/ui/buttons/Button";

const EmpTasks = ({ children = <div></div> }) => {

  return (
    <div className="border border-primary-default border-solid rounded-xl mt-9 p-6">
      <div className="flex items-center justify-between w-full">
        <div className="flex">
          <Avatar alt="Staff" src="/images/users/avatar.jpeg" />
          <div className="ml-3">
            <span className="block">UIUX</span>
            <span className="text-secondary-default">Mohammed Eltawil</span>
          </div>
        </div>
        <Button className="w-fit">Add Task +</Button>
      </div>
      {children}
    </div>
  );
};

export default EmpTasks;
