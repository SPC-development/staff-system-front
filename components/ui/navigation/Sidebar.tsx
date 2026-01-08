'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import CloseIcon from '@mui/icons-material/Close';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import { PATHS } from '@/utils/router.helper';
import { useLogout } from '@/components/pages/auth/logout/useLogout';
import HomeIcon from '@/components/icons/HomeIcon';
import EmployeesIcon from '@/components/icons/EmployeesIcon';
import ClientsIcon from '@/components/icons/ClientsIcon';
import MeetingsIcon from '@/components/icons/MeetingsIcon';
import ProjectEsIcon from '@/components/icons/ProjectEsIcon';
import ReceiptVoucherIcon from '@/components/icons/ReceiptVoucherIcon';
import ContractIcon from '@/components/icons/ContractIcon';
import StarIcon from '@mui/icons-material/Star';
import logo from '/public/images/logo.svg';

interface SideBarProps {
  isOpen: boolean;
  onClose: () => void;
}

const SideBar = ({ isOpen, onClose }: SideBarProps) => {
  const { logout } = useLogout();
  const pathname = usePathname();

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      {/* Backdrop for mobile */}
      {isOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={onClose} />}
      {/* Sidebar */}
      <div
        className={`
          fixed lg:relative
          bg-white-default rounded-r-lg shadow-[0_0_60px_-10px_#ddd]
          w-[273px] pb-6 h-screen overflow-y-auto
          transition-transform duration-300 ease-in-out
          z-50
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Close button (mobile) */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 lg:hidden text-gray-500 hover:text-gray-700"
          aria-label="Close menu"
        >
          <CloseIcon />
        </button>

        {/* Logo */}
        <Link href={PATHS.HOME}>
          <span className="overflow-hidden w-20 h-20 rounded-full">
            <Image src={logo} alt="logo" width={0} height={0} className="w-full h-auto absolute pointer-events-none" />
          </span>
        </Link>

        {/* Main links */}
        <div className="pl-6 flex flex-col gap-10 -mt-10 pt-[215px] pb-20">
          <Link
            href={PATHS.HOME}
            className={`flex gap-3 items-center ${
              pathname === PATHS.HOME ? 'text-primary-default' : 'text-secondary-default'
            }`}
            onClick={onClose}
          >
            <HomeIcon />
            Home
          </Link>

          <Link
            href={PATHS.EMPLOYEES}
            className={`flex gap-3 items-center ${
              pathname === PATHS.EMPLOYEES ? 'text-primary-default' : 'text-secondary-default'
            }`}
            onClick={onClose}
          >
            <EmployeesIcon />
            Employees
          </Link>

          <Link
            href={PATHS.CLIENTS.ROOT}
            className={`flex gap-3 items-center ${
              pathname === PATHS.CLIENTS.ROOT ? 'text-primary-default' : 'text-secondary-default'
            }`}
            onClick={onClose}
          >
            <ClientsIcon />
            Clients
          </Link>

          <Link
            href={PATHS.PROJECTS.ROOT}
            className={`flex gap-3 items-center ${
              pathname === PATHS.PROJECTS.ROOT ? 'text-primary-default' : 'text-secondary-default'
            }`}
            onClick={onClose}
          >
            <EmployeesIcon />
            Projects
          </Link>

          <Link
            href={PATHS.MEETINGS}
            className={`flex gap-3 items-center ${
              pathname === PATHS.MEETINGS ? 'text-primary-default' : 'text-secondary-default'
            }`}
            onClick={onClose}
          >
            <MeetingsIcon />
            Meetings
          </Link>

          <Link
            href={PATHS.RATINGS.ROOT}
            className={`flex gap-3 items-center ${
              pathname?.startsWith(PATHS.RATINGS.ROOT) ? 'text-primary-default' : 'text-secondary-default'
            }`}
            onClick={onClose}
          >
            <StarIcon />
            Ratings
          </Link>

          <Link
            href={PATHS.ATTENDANCE.ROOT}
            className={`flex gap-3 items-center ${
              pathname === PATHS.ATTENDANCE.ROOT ? 'text-primary-default' : 'text-secondary-default'
            }`}
            onClick={onClose}
          >
            <EmployeesIcon />
            Attendance
          </Link>

          <Link
            href={PATHS.PROJECTS.PROJECT_ESTIMATE}
            className={`flex gap-3 items-center ${
              pathname === PATHS.PROJECTS.PROJECT_ESTIMATE ? 'text-primary-default' : 'text-secondary-default'
            }`}
            onClick={onClose}
          >
            <ProjectEsIcon />
            Project Estimate
          </Link>

          <Link
            href={PATHS.RECIPTVOUCHER}
            className={`flex gap-3 items-center ${
              pathname === PATHS.RECIPTVOUCHER ? 'text-primary-default' : 'text-secondary-default'
            }`}
            onClick={onClose}
          >
            <ReceiptVoucherIcon />
            Receipt voucher
          </Link>

          <Link
            href={PATHS.CONTRACT}
            className={`flex gap-3 items-center ${
              pathname === PATHS.CONTRACT ? 'text-primary-default' : 'text-secondary-default'
            }`}
            onClick={onClose}
          >
            <ContractIcon />
            Contract
          </Link>
        </div>

        <div className="flex items-center justify-center">
          <hr className="border-2 border-sky-200 shadow-lg rounded w-[80%]" />
        </div>

        {/* Bottom actions */}
        <div className="pl-6 flex flex-col gap-6 pt-6">
          <Link
            href={PATHS.SETTINGS}
            className={`flex gap-3 items-center ${
              pathname === PATHS.SETTINGS ? 'text-primary-default' : 'text-secondary-default'
            }`}
            onClick={onClose}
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
    </>
  );
};

export default SideBar;
