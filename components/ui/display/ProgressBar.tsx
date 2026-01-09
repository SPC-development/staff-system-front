'use client';

// import { Colors, ColorTypeProject } from '@/utils/types';
import { ColorTypeProject } from '@/utils/types';
import { LinearProgress } from '@mui/material';
import React from 'react';

interface ProgressBarProps {
  color: ColorTypeProject;
  value: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ color, value }) => {
  return (
    <LinearProgress
      color={color}
      value={value}
      variant="determinate"
      className="h-10"
      sx={{
        height: '8px',
        borderRadius: 99,
      }}
    />
  );
};

export default ProgressBar;
