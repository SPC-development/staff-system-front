'use client';

import React from 'react';
import { InputTypes } from '@/utils/types';
import { TextField } from '@mui/material';

interface InputProps {
  id: string;
  value: string;
  type: InputTypes;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  label: string;
  placeholder?: string;
  variant? : 'filled' | 'outlined';
  error?: boolean 
}

const TextInput: React.FC<InputProps> = ({
  id,
  value,
  type,
  onChange,
  required = false,
  placeholder = '',
  variant = 'filled', 
  error = false,
}) => {

  return (
    <TextField
      id={id}
      value={value}
      type={type}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      variant={variant}
      error={error}
    />
  );
};

export default TextInput;