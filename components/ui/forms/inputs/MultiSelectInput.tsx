'use client';

import React from 'react';
import { Select, MenuItem } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
interface SelectInputProps {
  id: string;
  onChange: (selectedValues: string[]) => void;
  required?: boolean;
  fullWidth?: boolean;
  defaultValue?: string[];
  value?: string[];
  options: Array<{ value: string; label: string }>;
  placeholderText?: string;
  className?: string;
  input?: React.ReactElement<any, any>;
  disabled?: boolean;
  renderValue?: (selected: string | string[]) => React.ReactNode;
}

const MultiSelectInput: React.FC<SelectInputProps> = ({
  id,
  onChange,
  required = false,
  fullWidth = true,
  defaultValue = [],
  value = [],
  options,
  className = '',
  input,
  disabled = false,
  renderValue,
}) => {
  return (
    <Select
      id={id}
      onChange={(e) => {
        const selectedValues =
          typeof e.target.value === 'string'
            ? e.target.value.split(',') // Handles cases where the value may arrive as a string
            : e.target.value;

        onChange(selectedValues); // Send processed values directly to the parent
      }}
      required={required}
      variant="filled"
      fullWidth={fullWidth}
      defaultValue={defaultValue}
      value={value}
      displayEmpty
      className={className}
      input={input}
      disabled={disabled}
      multiple
      renderValue={renderValue}
    >
      {options.map((option, index) => (
        <MenuItem key={index} value={option.value}>
          {option.label}
          {value.includes(option.value) && <CheckIcon />}
        </MenuItem>
      ))}
    </Select>
  );
};

export default MultiSelectInput;
