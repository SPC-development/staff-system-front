'use client';

/**
 * Auth Context for Role-Based Access Control (RBAC)
 *
 * TEMPORARY IMPLEMENTATION USING localStorage
 * ============================================
 * This context uses localStorage as the single source of truth for authentication.
 * It strictly implements the following requirements:
 * 1. Roles: 'owner' | 'pm' | 'employee'
 * 2. Storage: 'STAFF_SYSTEM_AUTH' key
 * 3. Features: login, logout, hasRole, canAccess
 * 4. Data: id, name, email, role
 */

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

export type UserRole = 'owner' | 'pm' | 'employee';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface AuthContextValue {
  // State
  user: AuthUser | null;
  role: UserRole | null;
  loading: boolean;

  // Actions
  login: (userData: AuthUser) => void;
  logout: () => void;

  // Helpers
  hasRole: (role: UserRole | UserRole[]) => boolean;
  canAccess: (path: string) => boolean;
}

// ============================================================================
// CONSTANTS & CONFIGURATION
// ============================================================================

const STAFF_SYSTEM_AUTH = 'STAFF_SYSTEM_AUTH';
const LOGIN_PATH = '/login';

// Role-based route access configuration
const ROLE_ROUTE_ACCESS: Record<string, UserRole[]> = {
  // Owner only
  '/owner': ['owner'],

  // Management (Owner & PM)
  '/settings': ['owner', 'pm'],
  '/projects/create': ['owner', 'pm'],
  '/projects/estimate': ['owner', 'pm'],
  '/employees': ['owner', 'pm'],
  '/clients': ['owner', 'pm'],
  '/receiptvoucher': ['owner', 'pm'],
  '/contract': ['owner', 'pm'],
  '/ratings/create': ['owner', 'pm'],

  // All staff (Owner, PM, Employee)
  '/meetings': ['owner', 'pm', 'employee'],
  '/attendance': ['owner', 'pm', 'employee'],
  '/projects': ['owner', 'pm', 'employee'], // View projects
  '/ratings': ['owner', 'pm', 'employee'],
  '/support': ['owner', 'pm', 'employee'],
  '/notifications': ['owner', 'pm', 'employee'],
};

// Default redirects per role
const ROLE_REDIRECTS: Record<UserRole, string> = {
  owner: '/owner',
  pm: '/projects',
  employee: '/attendance',
};

// ============================================================================
// CONTEXT CREATION
// ============================================================================

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// ============================================================================
// AUTH PROVIDER
// ============================================================================

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();

  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  // 1. Initialize from localStorage
  useEffect(() => {
    // Only run on client
    if (typeof window === 'undefined') return;

    try {
      const stored = localStorage.getItem(STAFF_SYSTEM_AUTH);
      if (stored) {
        const parsed = JSON.parse(stored) as AuthUser;
        if (parsed && parsed.role && parsed.id) {
          setUser(parsed);
        } else {
          localStorage.removeItem(STAFF_SYSTEM_AUTH);
        }
      }
    } catch {
      localStorage.removeItem(STAFF_SYSTEM_AUTH);
    } finally {
      setLoading(false);
    }
  }, []);

  // 2. Protect Routes (Redirect logic)
  useEffect(() => {
    if (loading) return;

    // Public routes that don't need auth
    const isPublic =
      pathname === LOGIN_PATH ||
      pathname.startsWith(LOGIN_PATH) ||
      pathname.includes('/splash') ||
      pathname === '/test-auth';

    if (!user && !isPublic) {
      router.push(LOGIN_PATH);
      return;
    }

    // Optional: Add more granular route protection here if needed,
    // but typically we let the page/layout handle specific access denied/rendering
    // or use the canAccess helper in components.
  }, [user, loading, pathname, router]);

  // 3. Actions & Helpers

  const login = useCallback(
    (userData: AuthUser) => {
      localStorage.setItem(STAFF_SYSTEM_AUTH, JSON.stringify(userData));
      setUser(userData);

      // Redirect to default dashboard based on role
      const target = ROLE_REDIRECTS[userData.role] || '/';
      router.push(target);
    },
    [router]
  );

  const logout = useCallback(() => {
    localStorage.removeItem(STAFF_SYSTEM_AUTH);
    setUser(null);
    router.push(LOGIN_PATH);
  }, [router]);

  const hasRole = useCallback(
    (targetRole: UserRole | UserRole[]) => {
      if (!user) return false;
      if (Array.isArray(targetRole)) {
        return targetRole.includes(user.role);
      }
      return user.role === targetRole;
    },
    [user]
  );

  const canAccess = useCallback(
    (path: string) => {
      if (!user) return false;

      // Find matching route config
      // We check if the requested path starts with any configured key
      // Implementation prioritizes most specific match (simplistic longest prefix match recommended if multiple overlap)

      // Simple check: iterate config
      let allowedRoles: UserRole[] | undefined;

      // Find exact match or parent route match
      // e.g. path '/projects/123' matches config '/projects'
      const match = Object.entries(ROLE_ROUTE_ACCESS).find(
        ([routePrefix]) => path === routePrefix || path.startsWith(`${routePrefix}/`)
      );

      if (match) {
        allowedRoles = match[1];
      }

      // If no restriction found, assume open to authenticated users OR restrictive (depends on policy).
      // For this system, we'll assume open to all authenticated users unless specified in ROLE_ROUTE_ACCESS
      // BUT typically strict RBAC implies default deny.
      // Given the prompt list, we strictly check against the list.

      if (allowedRoles) {
        return allowedRoles.includes(user.role);
      }

      // If route isn't listed in protected routes, allows access?
      // Let's assume yes for now as basic verification, or return true.
      return true;
    },
    [user]
  );

  // 4. Context Value
  const contextValue = useMemo<AuthContextValue>(
    () => ({
      user,
      role: user?.role ?? null,
      loading,
      login,
      logout,
      hasRole,
      canAccess,
    }),
    [user, loading, login, logout, hasRole, canAccess]
  );

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
