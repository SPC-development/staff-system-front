"use client";
import { ReactNode } from "react";
import Button from "./Button";

interface IconButtonProps {
  children: ReactNode;
  icon: ReactNode;
  color?: 'primary';
  onClick: () => void;
}

const IconButton: React.FC<IconButtonProps> = ({
  children,
  icon,
  color = 'primary',
  onClick,
}) => {

  return (
    <Button 
      onClick={onClick}
      color={color}
    >
        {icon} { children}
    </Button>
  );
};

export default IconButton;
// =======
// import React from 'react'
// import Image from 'next/image'
// import PlusIcon from '@/public/icons/plus-icon.png'

// const IconButton = () => {
//   return (
//     <button className='w-[429px] flex items-center justify-center gap-2 bg-success-500 text-white-100 font-inter font-bold text-16 rounded-default m-auto py-2.5'>
//       <Image src={PlusIcon} alt={'PlusIcon'}   />
//         IconButton
//     </button>
//   )
// }

// export default IconButton
// >>>>>>> adef719 (feat: add MeetingReminder component and integrate it into the Home page)
