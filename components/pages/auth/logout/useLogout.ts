import { useRouter } from 'next/navigation';

export const useLogout = () => {
  const router = useRouter();

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch (err: any) {
      console.error('Logout failed:', err);
    }

    router.push('/login');
  };

  return { logout };
};
