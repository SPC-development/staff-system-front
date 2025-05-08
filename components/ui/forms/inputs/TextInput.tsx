'use client';

import React from 'react';
import { InputTypes } from '@/utils/types';
import { TextField } from '@mui/material';

interface InputProps {
  id: string;
  name?: string;
  type?: InputTypes;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  required?: boolean;
  placeholder?: string;
  variant?: 'filled' | 'outlined';
  error?: boolean;
  disabled?: boolean;
  multiline?: boolean;
  rows?: number;
  sx?: any;
  className?: string;
}

const TextInput: React.FC<InputProps> = ({
  id,
  type,
  name,
  value = '',
  onChange = () => {},
  required = false,
  placeholder = '',
  variant = 'filled',
  error = false,
  disabled = false,
  multiline = false,
  rows = 1,
  sx = {},
  className,
}) => {
  return (
    <TextField
      id={id}
      name={name}
      {...(!multiline && { type })}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      variant={variant}
      error={error}
      fullWidth
      disabled={disabled}
      multiline={multiline}
      rows={multiline ? rows : undefined}
      sx={sx}
      className={className}
    />
  );
};

export default TextInput;
