'use client';

import Text from '@/components/atoms/Text';
import PersonIcon from '@mui/icons-material/Person';
import LockIcon from '@mui/icons-material/Lock';
import ProfilePhotoUploader from './ProfilePhotoUploader';
import ProfileForm from './ProfileForm';
import ChangePasswordForm from './ChangePasswordForm';
import DynamicTabs from '@/components/molecules/Tabs';

const SettingsPage = () => {
  return (
    <>
      <div className="mb-12 mt-12 flex">
        <ProfilePhotoUploader />
        <div className="ml-12 flex flex-col justify-center">
          <Text weight="bold" size="4xl">
            Ahmed Ali
          </Text>
          <Text size="2xl" className="text-secondary-default">
            UI/UX Designer
          </Text>
        </div>
      </div>

      <DynamicTabs
        tabs={[
          {
            label: 'Personal Information',
            content: <ProfileForm />,
            icon: <PersonIcon />,
          },
          {
            label: 'Security',
            content: <ChangePasswordForm />,
            icon: <LockIcon />,
          },
        ]}
      />
    </>
  );
};

export default SettingsPage;
