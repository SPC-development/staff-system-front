import { PATHS } from '@/utils/router.helper';
import Link from 'next/link';
import React from 'react';

const HomePage = () => {
  return (
    <div>
      <h1>Home Page</h1>
      <Link href={PATHS.AUTH.LOGIN}>Login</Link>
    </div>
  );
};

export default HomePage;
