import Link from 'next/link';
import React, { FC, ReactNode, SetStateAction } from 'react';

interface SidebarLinksProps {
  href: string;
  conditionPathName: boolean;
  icon: ReactNode;
  title: string;
  isMobile: SetStateAction<boolean>;
}

const SidebarLinks: FC<SidebarLinksProps> = ({ href, conditionPathName, icon, title, isMobile }: SidebarLinksProps) => {
  return (
    <Link
      href={href}
      className={`flex gap-3 items-center w-fit ${conditionPathName ? 'text-primary-default' : 'text-secondary-default'}`}
    >
      {icon}
      {!isMobile && <>{title}</>}
    </Link>
  );
};

export default SidebarLinks;
