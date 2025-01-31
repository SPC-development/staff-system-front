'use client';

import React from 'react';
import { Select, MenuItem, SelectChangeEvent } from '@mui/material';

interface SelectInputProps {
  id: string;
  onChange?: (e: SelectChangeEvent) => void;
  required?: boolean;
  fullWidth?: boolean;
  defaultValue?: string;
  value?: string;
  options: Array<{ value: string; label: string }>;
}

const SelectInput: React.FC<SelectInputProps> = ({
  id,
  onChange = () => {},
  required = false,
  fullWidth = true,
  defaultValue = '',
  value = '',
  options,
}) => {
  return (
    <Select
      id={id}
      onChange={onChange}
      required={required}
      variant="filled"
      fullWidth={fullWidth}
      defaultValue={defaultValue}
      value={value}
    >
      {options.map((option, index) => (
        <MenuItem key={index} value={option.value}>
          {option.label}
        </MenuItem>
      ))}
    </Select>
  );
};

export default SelectInput;
