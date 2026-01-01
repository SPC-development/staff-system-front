'use client';

import React from 'react';
import { Rating as BaseRating } from '@mui/material';

interface RatingProps {
  value: number;
  readOnly?: boolean;
  onChange?: (e: React.SyntheticEvent, value: number | null) => void;
}

const Rating: React.FC<RatingProps> = ({ value, readOnly = true, onChange }) => {
  return (
    <BaseRating
      value={value}
      readOnly={readOnly}
      precision={0.5}
      onChange={onChange ? onChange : undefined}
      sx={{
        color: '#FFB800',
      }}
    />
  );
};

export default Rating;
