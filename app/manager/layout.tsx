import Navbar from "@/components/layoutComponents/Navbar";
import SideBar from "@/components/layoutComponents/Sidebar";
import React, { ReactNode } from "react";

//Main layout for all the project-managers dashboard pages

const ManagerLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex flex-col gap-5 bg-[#f8f9fa] justify-center">
      <div className="flex">
        <div className="w-1/6 bg-white">
          <SideBar />
        </div>
        <div className="w-5/6 items-center flex flex-col">
          <Navbar />
          <div className="w-[95%]  bg-white  items-center  rounded-xl  ">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagerLayout;
