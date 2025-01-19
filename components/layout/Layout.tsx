'use client';

import React, { ReactNode } from 'react';

import SideBar from '@/components/ui/navigation/Sidebar';
import Navbar from '@/components/ui/navigation/Navbar';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { ThemeProvider } from '@mui/material/styles';
import theme from '@/theme';
import { usePathname } from 'next/navigation';
import { PATHS } from '@/utils/constants';

export default function Layout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const pathname = usePathname();

  const isAuthPath = (): boolean => {
    const authPaths = Object.values(PATHS.AUTH);

    return authPaths.includes(pathname);
  };

  if (isAuthPath()) {
    return <>{children}</>;
  }

  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={theme}>
        <div className="flex h-screen bg-secondary-light">
          <aside>
            <SideBar />
          </aside>
          <main className="flex-1 px-gap-17 pt-gap-13 pb-gap-72 w-full min-h-screen">
            <Navbar />
            <div
              className={`flex flex-col ${pathname !== PATHS.HOME.ROOT ? 'bg-white-default' : ''} rounded-xl mt-7 px-8 pb-20`}
            >
              {children}
            </div>
          </main>
        </div>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
