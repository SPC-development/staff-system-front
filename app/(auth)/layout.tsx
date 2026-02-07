'use client';

import { ReactNode, useEffect } from 'react';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import logo from '@/public/images/logo.svg';
import { PATHS } from '@/utils/router.helper';
import useAuth from '@/hooks/useAuth';
import { ROLE_REDIRECTS } from '@/context/AuthContext';

const AuthLayout = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const { role, login } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (role) {
      router.replace(ROLE_REDIRECTS[role]);
      return;
    }
  }, [role, router]);

  const handleLoginWithOwner = () => {
    login({
      id: '1',
      email: 'owner@owner.com',
      name: 'Yousef_owner',
      role: 'owner',
    });
  };

  const handleLoginWithPm = () => {
    login({
      id: '2',
      email: 'pm@pm.com',
      name: 'Yousef_pm',
      role: 'pm',
    });
  };

  const handleLoginWithEmployee = () => {
    login({
      id: '3',
      email: 'employee@employee.com',
      name: 'Yousef_employee',
      role: 'employee',
    });
  };

  return (
    <div className={`overflow-x-hidden auth-bg flex flex-col ${pathname === PATHS.AUTH.SPLASH && 'splash-bg'}`}>
      {/* Logo - Hidden on splash screen */}
      {pathname !== PATHS.AUTH.SPLASH && (
        <div className="absolute top-8 left-8">
          <Image src={logo} width={200} alt="Company Logo" priority />
        </div>
      )}

      {/* Main Content */}
      <main className="flex items-center justify-center min-h-screen">{children}</main>
      <article
        className="flex flex-col gap-6 mt-16 mb-8  mx-auto border border-gray-300 rounded-lg p-4"
        style={{ width: 'min(350px, 90%)' }}
      >
        <h1>Choose avaliable users</h1>
        <div
          onClick={handleLoginWithOwner}
          className="flex flex-col hover:border-gray-600 transition-colors rounded-lg cursor-pointer gap-2 px-4 py-2 border border-gray-400"
        >
          <h3 className="text-lg text-gray-800">Owner</h3>
          <p className="text-medium text-gray-600">owner@owner.com</p>
        </div>
        <div
          onClick={handleLoginWithEmployee}
          className="flex flex-col hover:border-gray-600 transition-colors rounded-lg cursor-pointer gap-2 px-4 py-2 border border-gray-400"
        >
          <h3 className="text-lg text-gray-800">Employee</h3>
          <p className="text-medium text-gray-600">employee@employee.com</p>
        </div>
        <div
          onClick={handleLoginWithPm}
          className="flex flex-col hover:border-gray-600 transition-colors rounded-lg cursor-pointer gap-2 px-4 py-2 border border-gray-400"
        >
          <h3 className="text-lg text-gray-800">Pm</h3>
          <p className="text-medium text-gray-600">pm@pm.com</p>
        </div>
      </article>
    </div>
  );
};

export default AuthLayout;
