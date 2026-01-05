'use client';
import React, { ReactNode, useState } from 'react';
import SideBar from '@/components/ui/navigation/Sidebar';
import Navbar from '@/components/ui/navigation/Navbar';
import { usePathname } from 'next/navigation';
import { isAuthPath } from '@/utils/router.helper';

export default function Layout({ children }: Readonly<{ children: ReactNode }>) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (isAuthPath(pathname)) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-secondary-light">
      {/* Sidebar */}
      <aside>
        <SideBar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      </aside>
      {/* Main content */}
      <main className="flex-1 px-4 sm:px-6 lg:px-gap-17 pt-4 sm:pt-gap-13 pb-10 sm:pb-gap-72 w-full min-h-screen">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />
        <div className="flex flex-col bg-white-default rounded-xl mt-4 sm:mt-7 px-4 sm:px-8 pb-10 sm:pb-20">
          {children}
        </div>
      </main>
    </div>
  );
}
