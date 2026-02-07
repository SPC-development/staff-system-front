import { useAuthContext, AuthContextValue } from '@/context/AuthContext';

/**
 * Custom hook to access authentication state and actions.
 * Wraps the internal useAuthContext for public consumption.
 *
 * @returns {AuthContextValue} The auth context containing user, role, loading state, login and logout.
 * @throws {Error} If used outside of an AuthProvider.
 *
 * @example
 * ```tsx
 * const { user, role, login, logout } = useAuth();
 *
 * if (role === 'owner') {
 *   // ...
 * }
 * ```
 */
export const useAuth = (): AuthContextValue => {
  return useAuthContext();
};

export default useAuth;
