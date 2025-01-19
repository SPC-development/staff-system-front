import React from 'react';
import { MuiTelInput } from 'mui-tel-input';

interface PhoneInputProps {
  id: string;
  value: string;
  label: string;
  onChange: () => void;
  required?: boolean;
}

const PhoneInput: React.FC<PhoneInputProps> = ({
  id, 
  onChange,
  required = false,
  value
}) => {

  return (
    <MuiTelInput
      id={id}
      value={value}
      onChange={onChange}
      variant="outlined"
      required={required}
      fullWidth
      className="bg-secondary-light rounded-xl h-14"
    />
  );
};

export default PhoneInput;
