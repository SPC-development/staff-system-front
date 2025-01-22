import React from 'react';
import { MuiTelInput, MuiTelInputInfo } from 'mui-tel-input';

interface PhoneInputProps {
  id: string;
  value: string;
  onChange: (value: string) => void;  
  required?: boolean;
  placeholder?: string;
}

const PhoneInput: React.FC<PhoneInputProps> = ({
  id, 
  value,
  onChange,
  required = false,
  placeholder = '',
}) => {

  return (
    <MuiTelInput
      id={id}
      value={value}
      onChange={(value: string) => onChange(value)}
      variant="outlined"
      required={required}
      placeholder={placeholder}
      fullWidth
      className="bg-secondary-light text-primary-dark rounded-xl h-14"
      />
  );
};

export default PhoneInput;
