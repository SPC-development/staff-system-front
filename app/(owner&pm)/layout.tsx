import RoleGuard from '@/guards/roleGuard';
import React, { ReactNode } from 'react';

const Layout = ({ children }: { children: ReactNode }) => {
  return <RoleGuard allowedRoles={['owner', 'pm']}>{children}</RoleGuard>;
};

export default Layout;
