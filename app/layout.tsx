import type { Metadata } from 'next';
import React, { ReactNode } from 'react';
import './globals.css';
import Layout from '@/components/layout/Layout';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v13-appRouter';
import { ThemeProvider } from '@mui/material';
import theme from '@/theme';
import StoreProvider from './StoreProvider';

export const metadata: Metadata = {
  title: 'SPC',
  description: 'Staff Management System',
  icons: {
    icon: '/images/logo.png',
  },
};

const RootLayout = async ({ children }: Readonly<{ children: ReactNode }>) => {
  console.log('RootLayout');
  return (
    <html lang="en">
      <body className={`antialiased`}>
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            <StoreProvider>
              <Layout>{children}</Layout>
            </StoreProvider>
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
};

export default RootLayout;
