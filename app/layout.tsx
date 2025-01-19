import type { Metadata } from 'next';
import React, { ReactNode } from 'react';
import './globals.css';
import Layout from '@/components/layout/Layout';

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
        <Layout>{children}</Layout>
      </body>
    </html>
  );
};

export default RootLayout;
