'use client';
import Image from 'next/image';
import React, { useState } from 'react';
// import admin from "@/public/employeesLayout/greenAdmin.svg";
// import chevrondown from "@/public/chevron-down.png";
// import setting from "@/public/employeesLayout/Setting.svg";
// import logout from "@/public/employeesLayout/Logout.svg";
import Ellipse from '@/public/images/users/avatar.jpeg';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import { PATHS } from '@/utils/router.helper';
import { useRouter } from 'next/navigation';
import { useLogout } from '@/components/pages/auth/logout/useLogout';

const UserMenu = () => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const { logout } = useLogout();

  return (
    <div className="relative">
      <div className="flex gap-4">
        <Image src={Ellipse} alt="" width={40} height={40} className="rounded-full object-cover shrink-0" />
        <div className="hidden sm:flex flex-col cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
          <div className="flex gap-2">
            <span className="text-xl">Ali Mohamed</span>
            <KeyboardArrowDownIcon fontSize="medium" />
            {/* <Image src= alt="" className="cursor-pointer" onClick={() => setIsOpen(!isOpen)} /> */}
          </div>
          <span className="w-fit border border-primary-default p-[2px] rounded-md text-sm text-primary-default font-medium">
            Admin
          </span>
          {/* <Image src={admin} alt="" className="cursor-pointer" /> */}
        </div>
      </div>

      {isOpen && (
        <div className="bg-white-default rounded-xl absolute top-12 -right-3 w-64 p-4 shadow-xl z-50">
          <div className="flex flex-col items-center gap-2 mt-2 mb-4">
            <Image src={Ellipse} alt="" width={50} height={50} className="rounded-full" />
            <h1 className="text-xl font-medium leading-5">Ali Mohamed</h1>
            <p className="text-lg text-primary-default leading-3">Admin</p>
          </div>
          <hr />
          <div className="py-2">
            <button
              className="flex items-center gap-3 my-2 text-secondary-dark"
              onClick={() => router.push(PATHS.SETTINGS)}
            >
              {/* <Image src={Ellipse} alt="" width={15} height={15} /> */}
              <SettingsIcon fontSize="small" />
              <h1 className="text-14 font-medium">Settings</h1>
            </button>
            <button className="flex items-center gap-3 text-red-light" onClick={() => logout()}>
              {/* <Image src={Ellipse} alt="" width={15} height={15} /> */}
              <LogoutIcon fontSize="small" />
              <h1 className="text-14 font-medium">Logout</h1>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
