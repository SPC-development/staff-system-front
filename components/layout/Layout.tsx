'use client';

import React, { ReactNode } from 'react';
import SideBar from '@/components/ui/navigation/Sidebar';
import Navbar from '@/components/ui/navigation/Navbar';
import { usePathname } from 'next/navigation';
import { isAuthPath } from '@/utils/router.helper';

export default function Layout({ children }: Readonly<{ children: ReactNode }>) {
  // ... (نفس الأكواد السابقة)
  return (
    <div className="flex min-h-screen bg-[#F8F9FA] overflow-x-hidden">
      {/* Sidebar: عرض ثابت 273px ولا يتغير */}
      <aside className="w-[273px] flex-shrink-0 hidden lg:block sticky top-0 h-screen bg-white">
        <SideBar />
      </aside>

      {/* Main Content: يملأ باقي الشاشة تماماً بدون mx-auto */}
      <main className="flex-1 flex flex-col min-h-screen w-full">
        <Navbar />
        {/* الحاوية هنا تأخذ العرض الكامل مع padding جانبي متناسق */}
        <div className="flex-1 p-gap-17">{children}</div>
      </main>
    </div>
  );
}
