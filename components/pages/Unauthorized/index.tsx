'use client';
import { ROLE_REDIRECTS, useAuthContext } from '@/context/AuthContext';
import { PATHS } from '@/utils/router.helper';
import DoNotDisturbIcon from '@mui/icons-material/DoNotDisturb';
import { useRouter } from 'next/navigation';
import React from 'react';

const UnauthorizedPage = () => {
  const { role, logout } = useAuthContext();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.replace(PATHS.AUTH.LOGIN);
  };

  if (!role || role === null) {
    router.replace(PATHS.AUTH.LOGIN);
  }

  if (role) {
    return (
      <div className="flex flex-col gap-4 justify-center items-center w-full min-h-screen">
        <div className="flex gap-4 border-2 rounded-lg w-fit px-4 py-1 mx-auto border-red-500  items-center justify-center">
          <DoNotDisturbIcon className="text-red-500" />
          <h1 className="font-semibold text-red-500">403</h1>
        </div>

        <div className="text-center">
          <h2 className="text-2xl">You don't have permission to access this page</h2>

          <p className="text-gray-700">
            Your role is : <strong>{role}</strong>
          </p>
        </div>

        <div className="flex items-center gap-4 justify-center mt-4">
          <button
            className="border cursor-pointer border-gray-300 rounded-lg px-4 py-1"
            onClick={() => router.push('/')}
          >
            الصفحة الرئيسية
          </button>

          <button className="border cursor-pointer border-gray-300 rounded-lg px-4 py-1" onClick={handleLogout}>
            تسجيل الخروج
          </button>

          <button
            className="border cursor-pointer border-gray-300 rounded-lg px-4 py-1"
            onClick={() => router.push(ROLE_REDIRECTS[role])}
          >
            الذهاب للصفحة المناسبة
          </button>
        </div>
      </div>
    );
  }
};

export default UnauthorizedPage;
