'use client';

import React, { ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import CircleButton from '../buttons/CircleButton';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import AddIcon from '@mui/icons-material/Add';
import { H2 } from '../typography/Heading';
import IconButton from '../buttons/IconButton';

interface PageHeaderProps {
  title: string;
  addBackButton?: boolean;
  button?: {
    children: ReactNode;
    handleClick: () => void;
  };
  filter?: React.ReactNode;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, addBackButton = false, button, filter }) => {
  const { children, handleClick } = button || {};
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  return (
    <div className="flex items-center justify-between gap-4 mt-10 w-full">
      <div className="flex items-center gap-4">
        {addBackButton && (
          <CircleButton onClick={handleBack} variant="default">
            <ArrowBackIosNewIcon color="primary" />
          </CircleButton>
        )}
        <H2>{title}</H2>
      </div>

      <div className="flex items-center gap-4">
        {filter && <div>{filter}</div>}
        {children && handleClick && (
          <IconButton
            onClick={handleClick}
            className="w-auto"
            icon={<AddIcon fontSize="large" />}
            bgColor="primary"
            bgVariant="default"
          >
            {children}
          </IconButton>
        )}
      </div>
    </div>
  );
};

export default PageHeader;
