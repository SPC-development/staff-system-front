'use client';

import React from 'react';
import Image from 'next/image';

interface AvatarGroupProps {
  count?: number;
  borderColor?: string;
}

export default function AvatarGroup({ count = 4, borderColor = 'border-primary-dark' }: AvatarGroupProps) {
  return (
    <div className="flex -space-x-2.5 mt-4">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`w-9 h-9 rounded-full border-[3px] ${borderColor} bg-gray-200 overflow-hidden relative shadow-md`}
        >
          <Image src="/images/users/avatar.jpeg" alt="user" fill className="object-cover" />
        </div>
      ))}
    </div>
  );
}
