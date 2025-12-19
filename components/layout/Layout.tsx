'use client';

import React, { ReactNode, useState, useEffect } from 'react';
import SideBar from '@/components/ui/navigation/Sidebar';
import Navbar from '@/components/ui/navigation/Navbar';
import { usePathname } from 'next/navigation';
import { isAuthPath } from '@/utils/router.helper';

export default function Layout({ children }: Readonly<{ children: ReactNode }>) {
  const pathname = usePathname();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIfMobile = () => setIsMobile(window.innerWidth < 768);
    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  if (isAuthPath(pathname)) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-secondary-light">
      {/* Sidebar - hidden on mobile */}
      <aside className={isMobile ? 'hidden' : 'block'}>
        <SideBar />
      </aside>

      {/* Main Content - FIXED PADDING ONLY */}
      <main
        className={`
        flex-1 
        ${isMobile ? 'w-full' : 'w-[calc(100%-16rem)]'}
        px-4 md:px-8 lg:px-12  // RESPONSIVE PADDING - MOST IMPORTANT FIX!
        pt-16 md:pt-8
        pb-8
        min-h-screen
        overflow-x-hidden  // PREVENT HORIZONTAL SCROLL
      `}
      >
        <Navbar />
        <div className="bg-white-default rounded-xl mt-4 md:mt-7 p-4 md:p-8 lg:pb-20">{children}</div>
      </main>
    </div>
  );
}
