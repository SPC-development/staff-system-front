'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PATHS } from '@/utils/constants';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';

const Protected = ({ children }: { children: React.ReactNode }) => {
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const token = useSelector((state: RootState) => state.auth.token);

  useEffect(() => {
    if (!token) {
      router.push(PATHS.AUTH.LOGIN);
    } else {
      setIsLoading(false);
    }
  }, [token, router]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return <>{children}</>;
};

export default Protected;
