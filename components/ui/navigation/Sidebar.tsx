'use client';
import React from 'react';
import SettingsIcon from '@mui/icons-material/Settings';
import Link from 'next/link';
import { PATHS } from '@/utils/router.helper';
import { useLogout } from '@/components/pages/auth/logout/useLogout';
import LogoutIcon from '@mui/icons-material/Logout';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import logo from '/public/images/logo.svg';
import HomeIcon from '@/components/icons/HomeIcon';
import EmployeesIcon from '@/components/icons/EmployeesIcon';
import ClientsIcon from '@/components/icons/ClientsIcon';
import MeetingsIcon from '@/components/icons/MeetingsIcon';
import ProjectEsIcon from '@/components/icons/ProjectEsIcon';
import ReceiptVoucherIcon from '@/components/icons/ReceiptVoucherIcon';
import ContractIcon from '@/components/icons/ContractIcon';
<<<<<<< HEAD
import StarIcon from '@mui/icons-material/Star';
=======
>>>>>>> company/develop

const SideBar = () => {
  const { logout } = useLogout();
  const pathname = usePathname();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="relative bg-white-default rounded-r-lg shadow-[0_0_60px_-10px_#ddd] w-[273px] pb-6 min-h-screen">
      <Link href={PATHS.HOME.ROOT}>
        <span className="overflow-hidden w-20 h-20 rounded-full ">
          <Image src={logo} alt="logo" width={0} height={0} className="w-full h-auto absolute " />
        </span>
      </Link>
      <div className="pl-6 flex flex-col gap-10 -mt-10 pt-[215px] pb-20">
        <Link
          href={PATHS.HOME.ROOT}
          className={`flex gap-3 items-center  ${pathname === PATHS.HOME.ROOT ? 'text-primary-default' : 'text-secondary-default'}`}
        >
          <HomeIcon />
          Home
        </Link>
        <Link
          href={PATHS.EMPLOYEES}
          className={`flex gap-3 items-center  ${pathname === PATHS.EMPLOYEES ? 'text-primary-default' : 'text-secondary-default'}`}
        >
          <EmployeesIcon />
          Employees
        </Link>
        <Link
<<<<<<< HEAD
            href={PATHS.RATINGS.ROOT}
            className={`flex gap-3 items-center ${
              pathname?.startsWith(PATHS.RATINGS.ROOT)
                ? 'text-primary-default'
                : 'text-secondary-default'
            }`}
          >
            <StarIcon />
             Ratings
          </Link>
        
        <Link
=======
>>>>>>> company/develop
          href={PATHS.CLIENTS}
          className={`flex gap-3 items-center  ${pathname === PATHS.CLIENTS ? 'text-primary-default' : 'text-secondary-default'}`}
        >
          <ClientsIcon />
          Clients
        </Link>
        <Link
          href={PATHS.PROJECTS.ROOT}
          className={`flex gap-3 items-center  ${pathname === PATHS.PROJECTS.ROOT ? 'text-primary-default' : 'text-secondary-default'}`}
        >
          <EmployeesIcon />
          <p>Projects</p>
        </Link>
        <Link
          href={PATHS.MEETINGS}
          className={`flex gap-3 items-center  ${pathname === PATHS.MEETINGS ? 'text-primary-default' : 'text-secondary-default'}`}
        >
          <MeetingsIcon />
          Meetings
        </Link>
        <Link
          href={PATHS.ATTENDANCE}
          className={`flex gap-3 items-center  ${pathname === PATHS.ATTENDANCE ? 'text-primary-default' : 'text-secondary-default'}`}
        >
          <EmployeesIcon />
          Attendance
        </Link>
        <Link
          href={PATHS.PROJECTESTIMATE}
          className={`flex gap-3 items-center  ${pathname === PATHS.PROJECTESTIMATE ? 'text-primary-default' : 'text-secondary-default'}`}
        >
          <ProjectEsIcon />
          Project Estimate
        </Link>
        <Link
          href={PATHS.RECIPTVOUCHER}
          className={`flex gap-3 items-center  ${pathname === PATHS.RECIPTVOUCHER ? 'text-primary-default' : 'text-secondary-default'}`}
        >
          <ReceiptVoucherIcon />
          Receipt voucher
        </Link>
        <Link
          href={PATHS.CONTRACT}
          className={`flex gap-3 items-center  ${pathname === PATHS.CONTRACT ? 'text-primary-default' : 'text-secondary-default'}`}
        >
          <ContractIcon />
          Contract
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
