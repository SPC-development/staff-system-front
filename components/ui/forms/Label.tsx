'use client'; 

import React from "react";

interface LabelProps {
  htmlFor: string;
  text: string;
  required?: boolean;
  textColor?: string; // لون النص
}

const Label: React.FC<LabelProps> = ({
  htmlFor,
  text,
  required = false,
  textColor = "text-sub-sub-secondary-100",
}) => {
  return (
    <label htmlFor={htmlFor} className={`font-inter mb-2 ml-1 ${textColor}`}>
      {text}
      {required && <span className="text-red-base ml-1">*</span>}
    </label>
  );
};

export default Label;
