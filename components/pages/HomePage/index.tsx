import { PATHS } from '@/utils/router.helper';
import Link from 'next/link';
import logo from '@/public/images/logo.svg';
import React from 'react';
import Image from 'next/image';

const HomePage = () => {
  return (
    <section className="w-full min-h-screen bg-slate-200 flex flex-col justify-center items-center">
      <Image
        src={logo}
        width={200}
        className="scale-[2] rounded-lg border border-emerald-300"
        alt="Company Logo"
        priority
      />
      <Link
        className="border z-20 border-emerald-500 px-4 py-1 rounded-lg cursor-pointer font-semibold text-emerald-500 hover:shadow-md transition-shadow hover:shadow-emerald-500 "
        href={PATHS.AUTH.LOGIN}
      >
        Login
      </Link>
    </section>
  );
};

export default HomePage;
