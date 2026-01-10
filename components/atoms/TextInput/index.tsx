'use client';

import React from 'react';
import { InputTypes } from '@/utils/types';
import { TextField } from '@mui/material';

interface InputProps {
  id: string;
  name?: string;
  type: InputTypes;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  placeholder?: string;
  variant?: 'filled' | 'outlined';
  error?: boolean;
  disabled?: boolean;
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
  className,
}) => {
  return (
    <TextField
      id={id}
      name={name}
      type={type}
      defaultValue={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      variant={variant}
      error={error}
      fullWidth={true}
      disabled={disabled}
      className={className}
    />
  );
};

export default TextInput;
