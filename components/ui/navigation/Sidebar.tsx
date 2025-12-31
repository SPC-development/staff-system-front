'use client';
import React, { ReactNode, useEffect, useState } from 'react';
import SettingsIcon from '@mui/icons-material/Settings';
import Link from 'next/link';
import { PATHS } from '@/utils/router.helper';
import { useLogout } from '@/components/pages/auth/logout/useLogout';
import LogoutIcon from '@mui/icons-material/Logout';
import { usePathname } from 'next/navigation';
import HomeIcon from '@/components/icons/HomeIcon';
import EmployeesIcon from '@/components/icons/EmployeesIcon';
import ClientsIcon from '@/components/icons/ClientsIcon';
import MeetingsIcon from '@/components/icons/MeetingsIcon';
import ProjectEsIcon from '@/components/icons/ProjectEsIcon';
import ReceiptVoucherIcon from '@/components/icons/ReceiptVoucherIcon';
import ContractIcon from '@/components/icons/ContractIcon';
import SidebarLinks from './SidebarLinks';

type linksType = { href: string; icon: ReactNode; title: string; conditionPathName: boolean };

const DATA_LINKS = (pathname: string): linksType[] => [
  {
    href: PATHS.HOME.ROOT,
    icon: <HomeIcon />,
    title: 'Home',
    conditionPathName: pathname === PATHS.HOME.ROOT,
  },
  {
    href: PATHS.EMPLOYEES,
    icon: <EmployeesIcon />,
    title: 'Employees',
    conditionPathName: pathname.includes(PATHS.EMPLOYEES),
  },
  {
    href: PATHS.CLIENTS,
    icon: <ClientsIcon />,
    title: 'Clients',
    conditionPathName: pathname.includes(PATHS.CLIENTS),
  },
  {
    href: PATHS.PROJECTS.ROOT,
    icon: <EmployeesIcon />,
    title: 'Projects',
    conditionPathName: pathname.includes(PATHS.PROJECTS.ROOT) && !pathname.includes(PATHS.PROJECTESTIMATE),
  },
  {
    href: PATHS.MEETINGS,
    icon: <MeetingsIcon />,
    title: 'Meetings',
    conditionPathName: pathname.includes(PATHS.MEETINGS),
  },
  {
    href: PATHS.ATTENDANCE,
    icon: <EmployeesIcon />,
    title: 'Attendance',
    conditionPathName: pathname.includes(PATHS.ATTENDANCE),
  },
  {
    href: PATHS.PROJECTESTIMATE,
    icon: <ProjectEsIcon />,
    title: 'Project Estimate',
    conditionPathName: pathname.includes(PATHS.PROJECTESTIMATE),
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

const SideBar = () => {
  const { logout } = useLogout();
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const pathname = usePathname();

  /**
   * When starting the project well get the width of window just one time
   */
  useEffect(() => {
    setIsMobile(window.innerWidth < 1042);
  }, []);

  useEffect(() => {
    const checkIfMobile = () => setIsMobile(window.innerWidth < 1042);
    window.addEventListener('resize', checkIfMobile);
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  const handleLogout = () => {
    logout();
  };

  return (
    <div
      className={`sticky top-0 bg-white-default rounded-r-lg w-[273px] h-[100vh]
        overflow-y-auto pb-6 ${isMobile && 'w-[73px] p-[.7rem]'}`}
    >
      <Link href={PATHS.HOME.ROOT}>
        <span
          className={`block bg-no-repeat w-full ${isMobile ? 'h-[50px]' : 'h-[140px]'}`}
          style={{
            backgroundImage: 'url(/images/logo.svg)',
            backgroundSize: `${isMobile ? '220%' : '125%'}`,
            backgroundPosition: `${isMobile ? 'center center' : '50% 45%'}`,
          }}
        ></span>
      </Link>
      <div className={`flex flex-col gap-8 mt-4 ${!isMobile ? 'pl-8' : 'items-center justify-center'}`}>
        {DATA_LINKS(pathname).map((link) => (
          <SidebarLinks key={link.title} {...link} isMobile={isMobile} />
        ))}
      </div>
      <div className="flex items-center justify-center">
        <hr
          className="border-2 my-8
         border-sky-200 rounded w-[80%]"
        />
      </div>
      <div className={`w-fit flex flex-col gap-8 ${!isMobile ? 'pl-8' : 'items-center justify-center'}`}>
        <Link
          href={'/settings'}
          className={`flex gap-3 items-center ${pathname === PATHS.SETTINGS ? 'text-primary-default' : 'text-secondary-default'}`}
        >
          <SettingsIcon fontSize="medium" />
          {!isMobile && <>Settings</>}
        </Link>
        <div className="flex gap-3 items-center text-red-700 cursor-pointer" onClick={handleLogout}>
          <LogoutIcon fontSize="medium" />
          {!isMobile && <>Log Out</>}
        </div>
      </div>
    </div>
  );
};

export default SideBar;
