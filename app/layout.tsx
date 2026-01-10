import './globals.css';
import type { Metadata } from 'next';
import React, { ReactNode } from 'react';
import TemplateLayout from '@/components/templates/TemplateLayout';
import TemplateMain from '@/components/templates/TemplateMain';

export const metadata: Metadata = {
  title: 'SPC',
  description: 'Staff Management System',
};

const RootLayout = async ({ children }: Readonly<{ children: ReactNode }>) => {
  return (
    <html lang="en">
      <body className={`antialiased`}>
        <TemplateLayout>
          <TemplateMain>{children}</TemplateMain>
        </TemplateLayout>
      </body>
    </html>
  );
};

export default RootLayout;
