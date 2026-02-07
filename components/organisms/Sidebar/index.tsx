'use client';
import React, { ReactNode } from 'react';
import Link from 'next/link';
// import Image from 'next/image';
import { usePathname } from 'next/navigation';
import CloseIcon from '@mui/icons-material/Close';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import { PATHS } from '@/utils/router.helper';
import HomeIcon from '@/utils/icons/HomeIcon';
import EmployeesIcon from '@/utils/icons/EmployeesIcon';
import ClientsIcon from '@/utils/icons/ClientsIcon';
import MeetingsIcon from '@/utils/icons/MeetingsIcon';
import ProjectEsIcon from '@/utils/icons/ProjectEsIcon';
import ReceiptVoucherIcon from '@/utils/icons/ReceiptVoucherIcon';
import ContractIcon from '@/utils/icons/ContractIcon';
// import StarIcon from '@mui/icons-material/Star';
// import logo from '/public/images/logo.svg';
import SidebarLinks from '../../molecules/SidebarLinks';
import { UserRoleType } from '@/context/AuthContext';
import useAuth from '@/hooks/useAuth';

interface SideBarProps {
  isOpen: boolean;
  onClose: () => void;
}

type linksType = { href: string; icon: ReactNode; title: string; conditionPathName: boolean; conditionRole: boolean };

const DATA_LINKS = (pathname: string, role: UserRoleType | null): linksType[] => [
  {
    href: role === 'owner' ? PATHS.OWNER : PATHS.DASHBOARD,
    icon: <HomeIcon />,
    title: 'Home',
    conditionPathName: role === 'owner' ? pathname === PATHS.OWNER : pathname === PATHS.DASHBOARD,
    conditionRole: true,
  },
  {
    href: PATHS.EMPLOYEES,
    icon: <EmployeesIcon />,
    title: 'Employees',
    conditionPathName: pathname.includes(PATHS.EMPLOYEES),
    conditionRole: role === 'owner' || role === 'pm',
  },
  {
    href: PATHS.CLIENTS.ROOT,
    icon: <ClientsIcon />,
    title: 'Clients',
    conditionPathName: pathname.includes(PATHS.CLIENTS.ROOT),
    conditionRole: role === 'owner' || role === 'pm',
  },
  {
    href: PATHS.PROJECTS.ROOT,
    icon: <EmployeesIcon />,
    title: 'Projects',
    conditionPathName: pathname.includes(PATHS.PROJECTS.ROOT) && !pathname.includes(PATHS.PROJECTS.PROJECT_ESTIMATE),
    conditionRole: true,
  },
  {
    href: PATHS.MEETINGS,
    icon: <MeetingsIcon />,
    title: 'Meetings',
    conditionPathName: pathname.includes(PATHS.MEETINGS),
    conditionRole: true,
  },
  {
    href: PATHS.ATTENDANCE.ROOT,
    icon: <EmployeesIcon />,
    title: 'Attendance',
    conditionPathName: pathname.includes(PATHS.ATTENDANCE.ROOT),
    conditionRole: true,
  },
  {
    href: PATHS.PROJECTS.PROJECT_ESTIMATE,
    icon: <ProjectEsIcon />,
    title: 'Project Estimate',
    conditionPathName: pathname.includes(PATHS.PROJECTS.PROJECT_ESTIMATE),
    conditionRole: role === 'owner' || role === 'pm',
  },
  {
    href: PATHS.RECIPTVOUCHER,
    icon: <ReceiptVoucherIcon />,
    title: 'Receipt voucher',
    conditionPathName: pathname.includes(PATHS.RECIPTVOUCHER),
    conditionRole: role === 'owner' || role === 'pm',
  },
  {
    href: PATHS.CONTRACT,
    icon: <ContractIcon />,
    title: 'Contract',
    conditionPathName: pathname.includes(PATHS.CONTRACT),
    conditionRole: role === 'owner' || role === 'pm',
  },
];

const SideBar = ({ isOpen, onClose }: SideBarProps) => {
  // const { logout } = useLogout();
  const pathname = usePathname();
  const { role, logout } = useAuth();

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
        <Link onClick={onClose} href={role === 'owner' ? PATHS.OWNER : PATHS.DASHBOARD} className="">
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
          {DATA_LINKS(pathname, role)
            .filter((link) => link.conditionRole)
            .map((link) => (
              <SidebarLinks key={link.title} onClick={onClose} {...link} />
            ))}
        </div>

        <div className="flex items-center justify-center">
          <hr className="border-2 border-sky-200 shadow-lg rounded w-[80%]" />
        </div>

        {/* Bottom actions */}
        <div className="pl-6 flex flex-col gap-6 pt-6">
          {(role === 'owner' || role === 'pm') && (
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
          )}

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
