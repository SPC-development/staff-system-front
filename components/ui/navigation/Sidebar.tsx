'use client';
import React from 'react';
import HomeIcon from '@mui/icons-material/Home';
import EmployeeIcon from '@mui/icons-material/Group';
import ReviewsIcon from '@mui/icons-material/Reviews';
import SupportAgentSharpIcon from '@mui/icons-material/SupportAgentSharp';
import PeopleOutlineSharpIcon from '@mui/icons-material/PeopleOutlineSharp';
import SettingsIcon from '@mui/icons-material/Settings';
import SupervisedUserCircleIcon from '@mui/icons-material/SupervisedUserCircle';
import Link from 'next/link';
import { PATHS } from '@/utils/router.helper';
import { useLogout } from '@/components/pages/auth/logout/useLogout';
import LogoutIcon from '@mui/icons-material/Logout';
import TopicSharpIcon from '@mui/icons-material/TopicSharp';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import logo from '/public/images/logo.svg';

const SideBar = () => {
  const { logout } = useLogout();
  const pathname = usePathname();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="relative bg-white-default rounded-r-lg shadow-[0_0_60px_-10px_#ddd] w-[273px] h-full">
      <Link href={PATHS.HOME.ROOT} className="">
        <span className="overflow-hidden w-20 h-20 rounded-full ">
          <Image src={logo} alt="logo" width={0} height={0} className="w-full h-auto absolute " />
        </span>
      </Link>
      <div className="pl-6 flex flex-col gap-10 -mt-10 pt-[215px] pb-20">
        <Link
          href={PATHS.HOME.ROOT}
          className={`flex gap-3 items-center  ${pathname === PATHS.HOME.ROOT ? 'text-primary-default' : 'text-secondary-default'}`}
        >
          <HomeIcon fontSize="medium" />
          Home
        </Link>
        <Link
          href={PATHS.EMPLOYEES}
          className={`flex gap-3 items-center  ${pathname === PATHS.EMPLOYEES ? 'text-primary-default' : 'text-secondary-default'}`}
        >
          <EmployeeIcon fontSize="medium" />
          Employees
        </Link>
        <Link
          href={PATHS.CLIENTS.ROOT}
          className={`flex gap-3 items-center  ${pathname.startsWith(PATHS.CLIENTS.ROOT) ? 'text-primary-default' : 'text-secondary-default'}`}
        >
          <SupervisedUserCircleIcon fontSize="medium" />
          <p>Clients</p>
        </Link>
        <Link
          href={PATHS.PROJECTS.ROOT}
          className={`flex gap-3 items-center  ${pathname.startsWith(PATHS.PROJECTS.ROOT) ? 'text-primary-default' : 'text-secondary-default'}`}
        >
          <TopicSharpIcon fontSize="medium" />
          <p>Projects</p>
        </Link>
        <Link
          href={PATHS.RATINGS.ROOT}
          className={`flex gap-3 items-center  ${pathname.startsWith(PATHS.RATINGS.ROOT) ? 'text-primary-default' : 'text-secondary-default'}`}
        >
          <ReviewsIcon fontSize="medium" />
          Ratings
        </Link>
        <Link
          href={PATHS.SUPPORT}
          className={`flex gap-3 items-center  ${pathname === PATHS.SUPPORT ? 'text-primary-default' : 'text-secondary-default'}`}
        >
          <SupportAgentSharpIcon fontSize="medium" />
          Support
        </Link>
        <Link
          href={PATHS.MEETINGS}
          className={`flex gap-3 items-center  ${pathname === PATHS.MEETINGS ? 'text-primary-default' : 'text-secondary-default'}`}
        >
          <PeopleOutlineSharpIcon fontSize="medium" />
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
        <Link
          href={'/settings'}
          className={`flex gap-3 items-center  ${pathname === PATHS.SETTINGS ? 'text-primary-default' : 'text-secondary-default'}`}
        >
          <SettingsIcon fontSize="medium" />
          Settings
        </Link>
        <div className="flex gap-3 items-center text-red-700 cursor-pointer" onClick={handleLogout}>
          <LogoutIcon fontSize="medium" />
          <p>Log Out</p>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
