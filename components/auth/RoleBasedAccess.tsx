'use client';

import { ReactNode } from 'react';
import { useAuth } from '@/hooks/useAuth';

interface RoleBasedAccessProps {
    children: ReactNode;
    roles: string[];
    fallback?: ReactNode;
}

export default function RoleBasedAccess({ children, roles, fallback = null }: RoleBasedAccessProps) {
    const { user, isAuthenticated, isLoading } = useAuth();

    if (isLoading) {
        return null;
    }

    if (!isAuthenticated || !user || !user.role) {
        return fallback;
    }

    if (roles.includes(user.role)) {
        return <>{children}</>;
    }

    return fallback;
}
