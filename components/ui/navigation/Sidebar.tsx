'use client';
import React, { ReactNode } from 'react';
import Link from 'next/link';
// import Image from 'next/image';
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
// import StarIcon from '@mui/icons-material/Star';
// import logo from '/public/images/logo.svg';
import SidebarLinks from './SidebarLinks';

interface SideBarProps {
  isOpen: boolean;
  onClose: () => void;
}

type linksType = { href: string; icon: ReactNode; title: string; conditionPathName: boolean };

const DATA_LINKS = (pathname: string): linksType[] => [
  {
    href: PATHS.HOME,
    icon: <HomeIcon />,
    title: 'Home',
    conditionPathName: pathname === PATHS.HOME,
  },
  {
    href: PATHS.EMPLOYEES,
    icon: <EmployeesIcon />,
    title: 'Employees',
    conditionPathName: pathname.includes(PATHS.EMPLOYEES),
  },
  {
    href: PATHS.CLIENTS.ROOT,
    icon: <ClientsIcon />,
    title: 'Clients',
    conditionPathName: pathname.includes(PATHS.CLIENTS.ROOT),
  },
  {
    href: PATHS.PROJECTS.ROOT,
    icon: <EmployeesIcon />,
    title: 'Projects',
    conditionPathName: pathname.includes(PATHS.PROJECTS.ROOT) && !pathname.includes(PATHS.PROJECTS.PROJECT_ESTIMATE),
  },
  {
    href: PATHS.MEETINGS,
    icon: <MeetingsIcon />,
    title: 'Meetings',
    conditionPathName: pathname.includes(PATHS.MEETINGS),
  },
  {
    href: PATHS.ATTENDANCE.ROOT,
    icon: <EmployeesIcon />,
    title: 'Attendance',
    conditionPathName: pathname.includes(PATHS.ATTENDANCE.ROOT),
  },
  {
    href: PATHS.PROJECTS.PROJECT_ESTIMATE,
    icon: <ProjectEsIcon />,
    title: 'Project Estimate',
    conditionPathName: pathname.includes(PATHS.PROJECTS.PROJECT_ESTIMATE),
  },
  {
    href: PATHS.RECIPTVOUCHER,
    icon: <ReceiptVoucherIcon />,
    title: 'Receipt voucher',
    conditionPathName: pathname.includes(PATHS.RECIPTVOUCHER),
  },
  {
    href: PATHS.CONTRACT,
    icon: <ContractIcon />,
    title: 'Contract',
    conditionPathName: pathname.includes(PATHS.CONTRACT),
  },
];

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
          fixed lg:sticky lg:top-0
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
        <Link href={PATHS.HOME} className="">
          <span
            className={`block bg-no-repeat w-full h-[140px] }`}
            style={{
              backgroundImage: 'url(/images/logo.svg)',
              backgroundSize: `125%`,
              backgroundPosition: `50% 45%`,
            }}
          ></span>
        </Link>

        {/* Main links */}
        <div className="pl-6 flex flex-col gap-10 pb-6 mt-6">
          {DATA_LINKS(pathname).map((link) => (
            <SidebarLinks key={link.title} {...link} />
          ))}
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
