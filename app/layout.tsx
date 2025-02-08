import type { Metadata } from 'next';
import React, { ReactNode } from 'react';
import './globals.css';
import Layout from '@/components/layout/Layout';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v13-appRouter';
import { ThemeProvider } from '@mui/material';
import theme from '@/theme';

export const metadata: Metadata = {
  title: 'SPC',
  description: 'Staff Management System',
  icons: {
    icon: '/images/logo.png',
  },
};

const RootLayout = async ({ children }: Readonly<{ children: ReactNode }>) => {
  return (
    <html lang="en">
      <body className={`antialiased`}>
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            <Layout>{children}</Layout>
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
};

export default RootLayout;
