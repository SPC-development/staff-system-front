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
  options: Array<{ value: string; label: string; icon?: React.ReactNode }>;
  className?: string;
  placeholder?: string;
}

const SelectInput: React.FC<SelectInputProps> = ({
  id,
  onChange = () => {},
  required = false,
  fullWidth = true,
  defaultValue = '',
  value = '',
  options,
  className,
  placeholder,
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
      renderValue={(selected) => {
        if (selected.length === 0 && placeholder) {
          return <span className="text-gray-400">{placeholder}</span>;
        }
        const selectedOption = options.find((opt) => opt.value === selected);
        return (
          <div className="flex items-center gap-2">
            {selectedOption?.icon}
            {selectedOption ? selectedOption.label : selected}
          </div>
        );
      }}
    >
      <MenuItem disabled value="">
        <span className="text-gray-400">{placeholder}</span>
      </MenuItem>
      {options.map((option, index) => (
        <MenuItem key={index} value={option.value}>
          <div className="flex items-center gap-2">
            {option.icon}
            {option.label}
          </div>
        </MenuItem>
      ))}
    </Select>
  );
};

export default SelectInput;
