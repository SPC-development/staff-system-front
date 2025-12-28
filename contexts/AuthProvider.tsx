'use client';

import React, { ReactNode, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AuthContext, User } from './AuthContext';
import { useLogoutMutation, useRefreshTokenMutation } from '@/redux/services/authApi';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { setCredentials, logout as logoutAction } from '@/redux/slices/authSlice';
import { MOCK_USERS } from '@/mock/Users';

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
    const router = useRouter();
    const dispatch = useAppDispatch();
    const { accessToken, user } = useAppSelector((state) => state.auth);

    const [logoutMutation] = useLogoutMutation();
    const [refreshTokenMutation] = useRefreshTokenMutation();

    const [isLoading, setIsLoading] = React.useState(true);

    // Rehydrate from localStorage on mount
    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        const storedToken = localStorage.getItem('accessToken');
        if (storedUser && storedToken && !accessToken) {
            dispatch(setCredentials({
                accessToken: storedToken,
                user: JSON.parse(storedUser)
            }));
        }
        setIsLoading(false);
    }, [dispatch, accessToken]);

    const login = useCallback(async (email: string, password: string) => {
        // Mock login logic
        const foundUser = MOCK_USERS.find(u => u.email === email && u.password === password);

        if (foundUser) {
            const mockToken = `mock-token-${foundUser.role}-${Date.now()}`;
            const { password: _, ...userWithoutPassword } = foundUser;

            // Persist to localStorage
            localStorage.setItem('user', JSON.stringify(userWithoutPassword));
            localStorage.setItem('accessToken', mockToken);

            dispatch(setCredentials({ accessToken: mockToken, user: userWithoutPassword }));
            router.push('/');
        } else {
            throw new Error('Invalid email or password');
        }
    }, [dispatch, router]);

    const logout = useCallback(async () => {
        try {
            // Optional: call logout mutation if backend exists, but here we stay frontend-only
            // await logoutMutation().unwrap();
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            localStorage.removeItem('user');
            localStorage.removeItem('accessToken');
            dispatch(logoutAction());
            router.push('/login');
        }
    }, [dispatch, router]);

    const refreshToken = useCallback(async () => {
        // Mock refresh: simply return existing token if valid
        const storedToken = localStorage.getItem('accessToken');
        if (storedToken) {
            // In a real mock, we might just keep it or "extend" it
            return;
        }

        try {
            const result = await refreshTokenMutation().unwrap();
            dispatch(setCredentials({ accessToken: result.accessToken, user }));
        } catch (error) {
            console.error('Token refresh error:', error);
            logout();
        }
    }, [dispatch, user, logout, refreshTokenMutation]);

    const value = {
        user,
        accessToken,
        isAuthenticated: !!accessToken,
        isLoading,
        login,
        logout,
        refreshToken,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
