'use client';
import React from 'react';
// import logo from "../../public/main-logo.png";
// import home from "../../public/employeesLayout/home.svg";
// import projects from "../../public/employeesLayout/Projects.svg";
// import setting from "../../public/employeesLayout/Setting.svg";
// import logout from "../../public/employeesLayout/Logout.svg";
// import ratting from "../../public/employeesLayout/Ratings.svg";
// import support from "../../public/employeesLayout/Support.svg";
// import meetings from "../../public/employeesLayout/Meetings.svg";
import Link from 'next/link';
import { PATHS } from '@/utils/router.helper';
// import Image from "next/image";

const SideBar = () => {
  return (
    <div className="bg-white-default rounded-r-lg shadow-[0_0_60px_-10px_#ddd] w-[273px] h-full">
      <div className="flex flex-col items-center py-8 ">
        <Link href={PATHS.HOME.ROOT}>{/* <Image src={logo} alt="" width={60} height={60} /> */}</Link>
      </div>
      <div className="pl-6 flex flex-col gap-10 pb-20">
        <Link href={PATHS.HOME.ROOT} className="flex gap-3">
          {/* <Image src={home} alt="" /> */}
          Home
        </Link>
        <Link href={PATHS.PROJECTS.ROOT} className="flex gap-3">
          {/* <Image src={projects} alt="" /> */}
          <p className="text-sky-700">Projects</p>
        </Link>
        <Link href={PATHS.RATINGS.ROOT} className="flex gap-3">
          {/* <Image src={ratting} alt="" /> */}
          Ratings
        </Link>
        <Link href={PATHS.SUPPORT} className="flex gap-3">
          {/* <Image src={support} alt="" /> */}
          Support
        </Link>
        <Link href={PATHS.MEETINGS} className="flex gap-3">
          {/* <Image src={meetings} alt="" /> */}
          Meetings
        </Link>
        <Link href={PATHS.PROJECT_ESTIMATE} className="flex gap-3">
          {/* <Image src={projects} alt="" /> */}
          Project Estimate
        </Link>
      </div>
      <div className="flex items-center justify-center">
        <hr className="border-2 border-sky-200 shadow-lg rounded w-[80%]  " />
      </div>
      <div className="pl-6 flex flex-col gap-6 pt-6">
        <Link href={'/settings'} className="flex gap-3">
          {/* <Image src={setting} alt="" /> */}
          Settings
        </Link>
        <Link href={'/logout'} className="flex gap-3">
          {/* <Image src={logout} alt="" /> */}
          <p className="text-red-700">Log Out</p>
        </Link>
      </div>
    </div>
  );
};

export default SideBar;
