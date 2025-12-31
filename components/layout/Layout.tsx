'use client';

import React, { ReactNode } from 'react';
import SideBar from '@/components/ui/navigation/Sidebar';
import Navbar from '@/components/ui/navigation/Navbar';
import { usePathname } from 'next/navigation';
import { isAuthPath } from '@/utils/router.helper';

export default function Layout({ children }: Readonly<{ children: ReactNode }>) {
  const pathname = usePathname();

  if (isAuthPath(pathname)) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-secondary-light " style={{ backgroundColor: 'hsl(0, 0%, 96%)' }}>
      {/* Sidebar - hidden on mobile */}
      <aside>
        <SideBar />
      </aside>

      {/* Main Content - FIXED PADDING ONLY */}
      <main className="flex-1 px-gap-17 pt-gap-13 pb-gap-72 w-full min-h-screen">
        <Navbar />
        <div className="bg-white-default rounded-xl mt-4 md:mt-7 p-4 md:p-8 lg:pb-20">{children}</div>
      </main>
    </div>
  );
}
