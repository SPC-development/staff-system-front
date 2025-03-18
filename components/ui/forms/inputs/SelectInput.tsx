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
  placeholderText?: string;
  className?: string;
  input?: React.ReactElement<any, any>;
  disabled?: boolean;
}

const SelectInput: React.FC<SelectInputProps> = ({
  id,
  onChange = () => {},
  required = false,
  fullWidth = true,
  defaultValue = '',
  value = '',
  options,
  placeholderText = '',
  className = '',
  input,
  disabled = false,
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
      displayEmpty
      className={className}
      input={input}
      disabled={disabled}
    >
      {' '}
      {/* Placeholder option */}
      {value === '' && (
        <MenuItem value="" disabled>
          {placeholderText}
        </MenuItem>
      )}
      {options.map((option, index) => (
        <MenuItem key={index} value={option.value}>
          {option.label}
        </MenuItem>
      ))}
    </Select>
  );
};

export default SelectInput;
