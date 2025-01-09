"use client"

import React, { ReactNode } from 'react'

import SideBar from '@/components/ui/navigation/Sidebar';
import Navbar from '@/components/ui/navigation/Navbar';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { ThemeProvider } from '@mui/material/styles';
import theme from '@/theme';
import { usePathname } from 'next/navigation';
import { PATHS } from '@/utils/constants';
import ContentWrapper from '../ui/navigation/ContentWrapper';

export default function Layout({ children }: Readonly<{ children: ReactNode }>) {
  const pathname  = usePathname();

  const isAuthPath = (): boolean => {
    const authPaths = Object.values(PATHS.AUTH);
    
    return authPaths.includes(pathname);
  }

  if (isAuthPath()) {
    return <>{children}</>;
  }

  return (
      <AppRouterCacheProvider>
      <ThemeProvider theme={theme}>
        <div className="flex h-screen bg-gray-100">
          <aside>
            <SideBar />
          </aside>
          <main className="flex-1 px-[38px] pt-[30px] pb-[72px] w-full min-h-screen">
            <Navbar />
            <ContentWrapper className="mt-7 px-8 py-[34px]">
              {children}
            </ContentWrapper>
          </main>
        </div>
      </ThemeProvider>
    </AppRouterCacheProvider>
  )
}
