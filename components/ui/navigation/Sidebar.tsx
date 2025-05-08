'use client';
import React from 'react';
import Link from 'next/link';
import { PATHS } from '@/utils/router.helper';

const SideBar = () => {
  return (
    <div className="bg-white-default rounded-r-lg shadow-[0_0_60px_-10px_#ddd] w-[273px] h-full">
      <div className="flex flex-col items-center py-8 ">
        <Link href={PATHS.HOME.ROOT} />
      </div>
      <div className="pl-6 flex flex-col gap-10 pb-20">
        <Link href={PATHS.HOME.ROOT} className="flex gap-3">
          {PATHS.HOME.TITLE}
        </Link>
        <Link href={PATHS.PROJECTS.ROOT} className="flex gap-3">
          {PATHS.PROJECTS.TITLE}
        </Link>
        <Link href={PATHS.FOLLOW_UP.ROOT} className="flex gap-3">
          {PATHS.FOLLOW_UP.TITLE}
        </Link>
        <Link href={PATHS.RATINGS.ROOT} className="flex gap-3">
          {PATHS.RATINGS.TITLE}
        </Link>
        <Link href={PATHS.SUPPORT.ROOT} className="flex gap-3">
          {PATHS.SUPPORT.TITLE}
        </Link>
        <Link href={PATHS.MEETINGS.ROOT} className="flex gap-3">
          {PATHS.MEETINGS.TITLE}
        </Link>
      </div>
      <div className="flex items-center justify-center">
        <hr className="border-2 border-sky-200 shadow-lg rounded w-[80%]  " />
      </div>
      <div className="pl-6 flex flex-col gap-6 pt-6">
        <Link href={PATHS.SETTINGS.ROOT} className="flex gap-3">
          {PATHS.SETTINGS.TITLE}
        </Link>
        <Link href={PATHS.LOG_OUT.ROOT} className="flex gap-3">
          <p className="text-red-700">{PATHS.LOG_OUT.TITLE}</p>
        </Link>
      </div>
    </div>
  );
};

export default SideBar;
