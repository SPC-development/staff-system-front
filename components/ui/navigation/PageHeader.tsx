"use client";

import React, { ReactNode } from "react";
import { useRouter } from "next/navigation";
import CircleButton from "../buttons/CircleButton";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import AddIcon from "@mui/icons-material/Add";
import { H2 } from "../typography/Heading";
import IconButton from "../buttons/IconButton";
interface PageHeaderProps {
  title: string,
  addBackButton: boolean,
  button?: {
    children: ReactNode,
    handleClick: () => void,
  };
}

const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  addBackButton = false,
  button,
}) => {
  const { children, handleClick } = button || {};

  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center justify-between gap-4">
        {addBackButton && <CircleButton onClick={handleBack}><ArrowBackIosNewIcon color="primary" /></CircleButton>}
        {addBackButton && (
          <CircleButton
            onClick={handleBack}
            color="primary"
          >
            <ArrowBackIosNewIcon
              color="primary"
              fontSize="small"
              className={`!text-blue-500 group-hover:!text-white-100`}
            />
          </CircleButton>
        )}
        <H2>{title}</H2>
      </div>
      {children && handleClick && (
        <IconButton
          onClick={handleClick}
          icon={<AddIcon fontSize="large" />}
          color="primary"
        >
          {children}
        </IconButton>
      )}
    </div>
  );
};

export default PageHeader;
