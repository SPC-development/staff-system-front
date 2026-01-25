import Link from 'next/link';
import React, { ReactNode } from 'react';

interface ISidebarLinksProps {
  href: string;
  conditionPathName: boolean;
  icon: ReactNode;
  title: string;
  onClick: () => void;
}

const SidebarLinks = ({ href, conditionPathName, icon, title, onClick }: ISidebarLinksProps) => {
  return (
    <Link
      onClick={onClick}
      href={href}
      className={`flex gap-3 items-center w-fit ${conditionPathName ? 'text-primary-default' : 'text-secondary-default'}`}
    >
      <p>{icon}</p>
      <p>{title}</p>
    </Link>
  );
};

export default SidebarLinks;
