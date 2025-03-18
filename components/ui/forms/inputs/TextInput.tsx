'use client';

import React from 'react';
import { InputTypes } from '@/utils/types';
import { InputAdornment, TextField } from '@mui/material';

interface InputProps {
  id: string;
  type: InputTypes;
  value?: string;
  className?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  placeholder?: string;
  variant?: 'filled' | 'outlined';
  error?: boolean;
  disabled?: boolean;
  multiline?: boolean;
  rows?: number;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
}

const TextInput: React.FC<InputProps> = ({
  id,
  type,
  value = '',
  className = '',
  onChange = () => {},
  required = false,
  placeholder = '',
  variant = 'filled',
  error = false,
  disabled = false,
  multiline,
  rows = 4, // Default rows for textarea
  startIcon,
  endIcon,
}) => {
  const isMultiline = type === 'textarea' || multiline; // Auto-enable multiline for textarea
  return (
    <TextField
      id={id}
      type={!isMultiline ? type : undefined} // ✅ Prevents MUI error for textarea
      defaultValue={value}
      onChange={onChange}
      placeholder={placeholder}
      className={className}
      required={required}
      variant={variant}
      error={error}
      fullWidth={true}
      disabled={disabled}
      multiline={isMultiline} // ✅ Enables textarea mode if needed
      rows={isMultiline ? rows : undefined} // ✅ Only applies rows when multiline is enabled
      slotProps={{
        input: {
          startAdornment: startIcon && <InputAdornment position="start">{startIcon}</InputAdornment>,
          endAdornment: endIcon && <InputAdornment position="end">{endIcon}</InputAdornment>,
        },
      }}
    />
  );
};

export default TextInput;
