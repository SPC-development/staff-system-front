'use client';

import React from 'react';
import { MenuItem, Select } from '@mui/material';

interface FilterProps {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}

const Filter: React.FC<FilterProps> = ({ value, onChange, options }) => {
  return (
    <div className="flex flex-col gap-1.5">
      <Select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        variant="outlined"
        displayEmpty
        className="h-10 min-w-[150px] bg-white rounded-md"
      >
        {options.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </Select>
    </div>
  );
};

export default Filter;
