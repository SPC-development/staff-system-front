'use client';

import { UserRoleType } from '@/context/AuthContext';
import useAuth from '@/hooks/useAuth';
import { PATHS } from '@/utils/router.helper';
import { useRouter } from 'next/navigation';
import { ReactNode, useEffect } from 'react';

interface IRoleGuardProps {
  children: ReactNode;
  allowedRoles: UserRoleType[];
}

const RoleGuard = ({ children, allowedRoles }: IRoleGuardProps) => {
  const { role } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!role) {
      router.replace(PATHS.AUTH.LOGIN);
      return;
    }

    if (!allowedRoles.includes(role)) {
      router.replace(PATHS.AUTH.UN_AUTHORIZED);
    }
  }, [role, router, allowedRoles]);

  if (!role || !allowedRoles.includes(role)) return;

  return children;
};

export default RoleGuard;
