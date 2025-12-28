'use client';

import { ReactNode, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

import { PATHS } from '@/utils/router.helper';

interface ProtectedRouteProps {
    children: ReactNode;
    roles?: string[];
}

export default function ProtectedRoute({ children, roles }: ProtectedRouteProps) {
    const { user, isAuthenticated, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading) {
            if (!isAuthenticated) {
                router.push(PATHS.AUTH.LOGIN);
            } else if (roles && user && !roles.includes(user.role || '')) {
                router.push(PATHS.AUTH.UNAUTHORIZED);
            }
        }
    }, [isAuthenticated, user, roles, router, isLoading]);

    if (isLoading || !isAuthenticated || (roles && user && !roles.includes(user.role || ''))) {
        return null; // or a loading spinner component
    }

    return <>{children}</>;
}
