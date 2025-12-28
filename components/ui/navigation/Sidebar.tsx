'use client';
import React from 'react';
import SettingsIcon from '@mui/icons-material/Settings';
import Link from 'next/link';
import { PATHS } from '@/utils/router.helper';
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
import RoleBasedAccess from '@/components/auth/RoleBasedAccess';

import { useAuth } from '@/hooks/useAuth';

const SideBar = () => {
  const { logout, user } = useAuth();
  const pathname = usePathname();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="relative bg-white-default rounded-r-lg shadow-[0_0_60px_-10px_#ddd] w-[273px] pb-6 min-h-screen">
      <Link href={PATHS.HOME.ROOT}>
        <div className="flex flex-col items-center pt-8">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-primary-default p-1">
            {user?.avatar ? (
              <Image
                src={user.avatar}
                alt="avatar"
                width={80}
                height={80}
                className="rounded-full w-full h-full object-cover"
              />
            ) : (
              <Image src={logo} alt="logo" width={80} height={80} className="w-full h-auto" />
            )}
          </div>
          {user && (
            <div className="mt-4 text-center px-4">
              <p className="font-bold text-secondary-default truncate">
                {user.firstname} {user.lastname}
              </p>
              <p className="text-xs text-primary-default uppercase tracking-wider font-semibold">{user.role}</p>
            </div>
          )}
        </div>
      </Link>
      <div className="pl-6 flex flex-col gap-8 mt-12 pb-20">
        <Link
          href={PATHS.HOME.ROOT}
          className={`flex gap-3 items-center  ${pathname === PATHS.HOME.ROOT ? 'text-primary-default' : 'text-secondary-default'}`}
        >
          <HomeIcon />
          Home
        </Link>

        <RoleBasedAccess roles={['owner', 'pm']}>
          <Link
            href={PATHS.EMPLOYEES}
            className={`flex gap-3 items-center  ${pathname === PATHS.EMPLOYEES ? 'text-primary-default' : 'text-secondary-default'}`}
          >
            <EmployeesIcon />
            Employees
          </Link>
        </RoleBasedAccess>

        <RoleBasedAccess roles={['owner', 'pm']}>
          <Link
            href={PATHS.CLIENTS}
            className={`flex gap-3 items-center  ${pathname === PATHS.CLIENTS ? 'text-primary-default' : 'text-secondary-default'}`}
          >
            <ClientsIcon />
            Clients
          </Link>
        </RoleBasedAccess>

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

        <RoleBasedAccess roles={['owner', 'pm']}>
          <Link
            href={PATHS.PROJECTESTIMATE}
            className={`flex gap-3 items-center  ${pathname === PATHS.PROJECTESTIMATE ? 'text-primary-default' : 'text-secondary-default'}`}
          >
            <ProjectEsIcon />
            Project Estimate
          </Link>
        </RoleBasedAccess>

        <RoleBasedAccess roles={['owner']}>
          <Link
            href={PATHS.RECIPTVOUCHER}
            className={`flex gap-3 items-center  ${pathname === PATHS.RECIPTVOUCHER ? 'text-primary-default' : 'text-secondary-default'}`}
          >
            <ReceiptVoucherIcon />
            Receipt voucher
          </Link>
        </RoleBasedAccess>

        <RoleBasedAccess roles={['owner']}>
          <Link
            href={PATHS.CONTRACT}
            className={`flex gap-3 items-center  ${pathname === PATHS.CONTRACT ? 'text-primary-default' : 'text-secondary-default'}`}
          >
            <ContractIcon />
            Contract
          </Link>
        </RoleBasedAccess>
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
