import React from "react";
import search from "../../public/employeesLayout/search.svg";
import admin from "../../public/employeesLayout/greenAdmin.svg";
import Ellipse from "../../public/employeesLayout/profile.svg";
import chevrondown from "../../public/chevron-down.png";
import sun from "../../public/employeesLayout/sun.svg";
import Image from "next/image";
import NotificationsMenu from "./NotificationsMenu";

const Navbar = () => {
  return (
    <div className=" flex px-8  py-2 items-center justify-between w-full gap-1">
      {/* left  */}
      <p className=" font-bold text-xl w-1/4">Dashboard</p>
      {/* search  */}
      <div className=" relative h-10 w-1/4">
        <Image
          src={search}
          alt=""
          width={25}
          height={20}
          className="absolute top-1/4 pr-2 mb-[2px] "
        />
        <input
          type="text"
          placeholder={"Search"}
          className="pl-4 text-sm px-20 py-2 rounded-xl flex items-center w-full"
        />
      </div>

      {/* icons  */}
      <div className=" flex gap-4 items-center justify-evenly w-2/4">
        <div className="cursor-pointer">
          <NotificationsMenu />
        </div>
        <div className="flex gap-2">
          <Image src={Ellipse} alt="" width={40} />
          <div className="flex flex-col ">
            <div className="flex gap-2">
              <span className="text-xl cursor-pointer">Ali Mohamed</span>
              <Image src={chevrondown} alt="" className="cursor-pointer" />
            </div>
            <Image src={admin} alt="" className="cursor-pointer" />
          </div>
        </div>
        <Image src={sun} alt="" className="cursor-pointer" />
      </div>
    </div>
  );
};

export default Navbar;
