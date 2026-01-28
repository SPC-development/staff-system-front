import LayoutTemplate from '@/components/templates/LayoutTemplate';
import './globals.css';
import type { Metadata } from 'next';
import React, { ReactNode } from 'react';
import DashboardTemplate from '@/components/templates/DashboardTemplate';
import { AuthProvider } from '@/context/AuthContext';

export const metadata: Metadata = {
  title: 'SPC',
  description: 'Staff Management System',
};

const RootLayout = async ({ children }: Readonly<{ children: ReactNode }>) => {
  return (
    <html lang="en">
      <body className={`antialiased`}>
        <AuthProvider>
          <LayoutTemplate>
            <DashboardTemplate>{children}</DashboardTemplate>
          </LayoutTemplate>
        </AuthProvider>
      </body>
    </html>
  );
};

export default RootLayout;
