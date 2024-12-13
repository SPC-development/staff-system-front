import React from "react";

type InputFieldProps = {
  id: string;
  placeholder: string;
  type?: string;
};

const InputField: React.FC<InputFieldProps> = ({ id, placeholder, type }) => {
  return (
    <input
      type={type}
      id={id}
      className="mt-3 text-custom-gray p-4 w-full border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
      placeholder={placeholder}
    />
  );
};

export default InputField;
