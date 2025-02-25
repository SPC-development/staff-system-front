'use client';
import React from 'react';
// import search from "@/public/employeesLayout/search.svg";
// import sun from "@/public/employeesLayout/sun.svg";
// import Image from "next/image";
import UserMenu from './UserMenu';
import LightModeIcon from '@mui/icons-material/LightMode';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsMenu from './NotificationsMenu';

const Navbar = () => {
  return (
    <div className="flex items-center justify-between w-full gap-1">
      {/* left  */}
      <p className="text-primary-dark font-bold text-3xl w-1/4">Dashboard</p>

      {/* search  */}
      <div className="relative w-1/2 flex items-center rounded-xl p-2 bg-white-default">
        {/* <Image src="/images/users/avatar.jpeg" alt="" width={25} height={20} /> */}
        <SearchIcon fontSize="small" style={{ color: 'gray' }} />
        <input type="text" placeholder={'Search'} className="h-5 text-lg px-2 w-full outline-none" />
      </div>

      {/* icons  */}
      <div className="flex gap-4 items-center justify-evenly w-2/4">
        <div className="cursor-pointer">
          <NotificationsMenu />
        </div>
        <UserMenu />
        {/* <Image src={sun} alt="" className="cursor-pointer" /> */}
      </div>

      {/* Theme Button */}
      <button className="bg-white-default rounded-3xl py-2 px-3 shadow-default" name="theme">
        <div className="bg-orange-default w-8 h-8 rounded-full flex items-center justify-center">
          <LightModeIcon fontSize="medium" className="text-white-default" />
        </div>
      </button>
    </div>
  );
};

export default Navbar;
