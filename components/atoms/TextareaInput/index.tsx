'use client';

import React from 'react';
import { TextareaAutosize } from '@mui/material';

interface TextareaInputProps {
  id: string;
  name?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  required?: boolean;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  minRows?: number;
  maxRows?: number;
}

const TextareaInput: React.FC<TextareaInputProps> = ({
  id,
  name,
  value = '',
  onChange = () => {},
  required = false,
  placeholder = '',
  disabled = false,
  className,
  minRows = 3,
  maxRows = 10,
}) => {
  return (
    <TextareaAutosize
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      disabled={disabled}
      className={className}
      minRows={minRows}
      maxRows={maxRows}
      style={{
        width: '100%',
        padding: '10px',
        fontSize: '16px',
        fontFamily: 'inherit',
        backgroundColor: 'rgba(248, 249, 250, 1)',
        border: 'none',
        outline: 'none',
        borderRadius: '12px',
        resize: 'none',
      }}
    />
  );
};

export default TextareaInput;
