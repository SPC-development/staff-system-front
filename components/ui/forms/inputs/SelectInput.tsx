'use client';

import React from 'react';
import { Select, MenuItem, SelectChangeEvent } from '@mui/material';

interface SelectInputProps {
  id: string;
  onChange?: (e: SelectChangeEvent) => void;
  required?: boolean;
  options: Array<{ value: string; label: string }>;
}

const SelectInput: React.FC<SelectInputProps> = ({
  id,
  onChange = () => {},
  required = false,
  options,
}) => {
  return (
    <Select id={id} onChange={onChange} required={required} variant="filled">
      {options.map((option, index) => (
        <MenuItem key={index} value={option.value}>
          {option.label}
        </MenuItem>
      ))}
    </Select>
  );
};

export default SelectInput;
