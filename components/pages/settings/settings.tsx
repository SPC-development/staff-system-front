'use client';

import DynamicTabs from '@/components/ui/navigation/Tabs';
import ProfileSection from '@/components/pages/settings/profile';
import SecuritySection from '@/components/pages/settings/security';
import { H5 } from '@/components/ui/typography/Heading';

import Text from '@/components/ui/typography/Text';
import Image from 'next/image';
import { FaUser, FaLock } from 'react-icons/fa';

export default function Settings() {
  return (
    <div className="w-full m-6 bg-white rounded-lg shadow-sm ">
      <div className="mb-8 flex">
        <Image src={'/images/users/avatar.jpeg'} alt="profile" width={100} height={100} className="rounded-full" />
        <div className="ml-4 flex flex-col justify-center">
          <H5 className="font-bold">Ahmed Ali</H5>
          <Text className="text-slate-500 dark:text-secondary-dark" size={24}>
            UI/UX Designer
          </Text>
        </div>
      </div>

      <DynamicTabs
        tabs={[
          {
            label: 'Personal Information',
            content: <ProfileSection />,
            icon: <FaUser />,
          },
          {
            label: 'Security',
            content: <SecuritySection />,
            icon: <FaLock />,
          },
        ]}
      />
    </div>
  );
}
