'use client';

import React from 'react';
import { MenuItem, Select, Typography } from '@mui/material';

interface FilterProps {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}

const Filter: React.FC<FilterProps> = ({ value, onChange, options }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <Select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        variant="outlined"
        displayEmpty
        sx={{
          height: 40,
          minWidth: 150,
          backgroundColor: 'white',
          borderRadius: 2,
        }}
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
