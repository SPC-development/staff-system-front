'use client'; 

import React from 'react';
import { InputTypes } from '@/utils/types';


interface InputProps {
    id: string;
    type: InputTypes;
    placeholder?: string;
    onChange?:  (e: React.ChangeEvent<HTMLInputElement | { value: unknown }>) => void;
    icon?: React.ReactNode; 
    required?: boolean;
    className?: string;
  }
  
  const TextInput: React.FC<InputProps> = ({
    id,
    type, 
    placeholder,
    onChange = () => {},
    icon,
    required = false,
    className = ''
    
  }) => {

    return (
      <>
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          onChange={onChange}
          required={required}
          className={`w-full px-4 py-2 rounded-md outline-none bg-secondary-light focus:ring-2 focus:ring-primary-default ${className}`}
        />

        {icon && (
          <div className={`absolute top-11 right-4 text-sub-sub-gray-100`}>
            {icon}
          </div>
        )}
      </>
    );
  };
  
  export default TextInput;