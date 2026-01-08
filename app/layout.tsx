import type { Metadata } from 'next';
import React, { ReactNode } from 'react';
import TemplateHome from '@/components/templates/TemplateHome';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v13-appRouter';
import { ThemeProvider } from '@mui/material';
import theme from '@/theme';
import StoreProvider from './StoreProvider';
import './globals.css';

export const metadata: Metadata = {
  title: 'SPC',
  description: 'Staff Management System',
};

const RootLayout = async ({ children }: Readonly<{ children: ReactNode }>) => {
  return (
    <html lang="en">
      <body className={`antialiased`}>
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            <StoreProvider>
              <TemplateHome>{children}</TemplateHome>
            </StoreProvider>
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
};

export default RootLayout;
