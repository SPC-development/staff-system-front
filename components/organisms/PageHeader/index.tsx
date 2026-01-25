'use client';

import React, { ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import CircleButton from '../../molecules/CircleButton';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import AddIcon from '@mui/icons-material/Add';
import { H2 } from '../../atoms/Heading';
import IconButton from '@/components/molecules/IconButton';
interface PageHeaderProps {
  title: string;
  addBackButton?: boolean;
  backPath?: string;
  button?: {
    children: ReactNode;
    handleClick: () => void;
  };
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, addBackButton = false, backPath, button }) => {
  const { children, handleClick } = button || {};

  const router = useRouter();

  const handleBack = () => {
    if (backPath) {
      router.push(backPath);
    } else {
      router.back();
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:mt-10">
      <div className="flex items-center justify-between gap-4">
        {addBackButton && (
          <CircleButton onClick={handleBack} variant="default">
            <ArrowBackIosNewIcon color="primary" />
          </CircleButton>
        )}
        <H2>{title}</H2>
      </div>
      {children && handleClick && (
        <IconButton
          onClick={handleClick}
          className="w-full sm:w-auto"
          icon={<AddIcon fontSize="large" />}
          bgColor="primary"
          bgVariant="default"
        >
          {children}
        </IconButton>
      )}
    </div>
  );
};

export default PageHeader;
