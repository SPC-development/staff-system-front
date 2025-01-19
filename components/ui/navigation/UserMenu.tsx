'use client';
// import Image from 'next/image';
//import React, { useState } from 'react';
// import admin from "@/public/employeesLayout/greenAdmin.svg";
// import Ellipse from "@/public/employeesLayout/profile.svg";
// import chevrondown from "@/public/chevron-down.png";
// import setting from "@/public/employeesLayout/Setting.svg";
// import logout from "@/public/employeesLayout/Logout.svg";

const UserMenu = () => {
  //const [isOpen, setIsOpen] = useState<Boolean>(false);

  return (
    <div className="relative">
      {/* <div className="flex gap-2 ">
        <Image src={Ellipse} alt="" width={40} />
        <div className="flex flex-col ">
          <div className="flex gap-2">
            <span className="text-xl cursor-pointer">Ali Mohamed</span>
            <Image
              src={chevrondown}
              alt=""
              className="cursor-pointer"
              onClick={() => setIsOpen(!isOpen)}
            />
          </div>
          <Image src={admin} alt="" className="cursor-pointer" />
        </div>
      </div>
      {isOpen && (
        <div className="bg-white rounded-xl absolute top-12 -right-3 w-64 p-4 shadow-xl">
          <div className="flex flex-col items-center gap-2 mt-2 mb-4">
            <Image src={Ellipse} alt="" width={50} height={50} />
            <h1 className="text-lg font-medium leading-5">Ali Mohamed</h1>
            <p className="text-sm text-blue-lighter leading-3">Admin</p>
          </div>
          <hr />
          <div className="p-2">
            <div className="flex items-center gap-3 my-1">
              <Image src={setting} alt="" width={15} height={15} />
              <h1 className=" text-sub-sub-secondary-100 font-medium">Settings</h1>
            </div>
            <div className="flex items-center gap-3 my-1">
              <Image src={logout} alt="" width={15} height={15} />
              <h1 className="text-red-base font-medium">Logout</h1>
            </div>
          </div>
        </div>
      )} */}
    </div>
  );
};

export default UserMenu;
