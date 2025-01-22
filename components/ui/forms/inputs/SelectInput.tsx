'use client';

import React from 'react';
import { Select, MenuItem, FormControl, SelectChangeEvent } from '@mui/material';

interface SelectInputProps {
  id: string;
  value: string;
  onChange:(e: SelectChangeEvent) => void;
  required?: boolean;
  placeholder?: string;
  options: Array<{ value: string; label: string }>;
}

const SelectInput: React.FC<SelectInputProps> = ({
  id, 
  value,
  onChange,
  required = false,
  placeholder = '',
  options,
}) => {
  return (
    <FormControl fullWidth>
      <Select
        id={id}
        value= {value}
        onChange={onChange}
        required={required}
        className="bg-secondary-light text-primary-dark rounded-xl h-14"
      >
      {placeholder && (
          <MenuItem value="" disabled>
            {placeholder}
          </MenuItem>
        )}
        {options.map((option, index) => (
          <MenuItem key={index} value={option.value} >{option.label}</MenuItem>
        ))}
      </Select>
    </FormControl>
  )
};

export default SelectInput;