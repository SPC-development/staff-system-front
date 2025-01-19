'use client';

import React from 'react';

interface LabelProps {
  htmlFor: string;
  text: string;
  required?: boolean;
}

const Label: React.FC<LabelProps> = ({ htmlFor, text, required = false }) => {
  return (
    <label
      htmlFor={htmlFor}
      className="font-inter text-secondary-dark mb-2 ml-1"
    >
      {text}
      {required && <span className="text-red-light ml-1">*</span>}
    </label>
  );
};

export default Label;
