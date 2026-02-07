import './globals.css';
import type { Metadata } from 'next';
import React, { ReactNode } from 'react';
import LayoutTemplate from '@/components/templates/LayoutTemplate';
import ProviderTemplate from '@/components/templates/ProviderTemplate';

export const metadata: Metadata = {
  title: 'SPC',
  description: 'Staff Management System',
};

const RootLayout = async ({ children }: Readonly<{ children: ReactNode }>) => {
  return (
    <html lang="en">
      <body className={`antialiased`}>
        <ProviderTemplate>
          <LayoutTemplate>{children}</LayoutTemplate>
        </ProviderTemplate>
      </body>
    </html>
  );
};

export default RootLayout;
