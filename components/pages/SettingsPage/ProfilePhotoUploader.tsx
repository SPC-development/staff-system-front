import { useState } from 'react';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import Image from 'next/image';
import FileInput from '@/components/atoms/FileInput';

const ProfilePhotoUploader = () => {
  const [photo, setPhoto] = useState<File | null>(null);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  return (
    <FileInput onFileChange={(file) => setPhoto(file)}>
      <div
        className="relative w-[104px] h-[104px] rounded-full border-4 border-primary-default cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="w-full h-full rounded-full">
          <Image
            src={photo ? URL.createObjectURL(photo) : '/images/users/avatar.jpeg'}
            alt="profile photo"
            width={100}
            height={100}
            className="w-full h-full object-cover rounded-full"
          />
        </div>

        {isHovered && (
          <div className="absolute inset-0 bg-secondary-default bg-opacity-50 flex items-center justify-center rounded-full">
            <PhotoCameraIcon className="text-primary-default" fontSize="large" />
          </div>
        )}

        {!isHovered && (
          <div className="absolute pointer-events-none bg-primary-default rounded-full w-10 h-10 -bottom-2 -right-2 flex items-center justify-center">
            <PhotoCameraIcon fontSize="small" className=" text-white-default" />
          </div>
        )}
      </div>
    </FileInput>
  );
};

export default ProfilePhotoUploader;
