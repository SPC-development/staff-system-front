import React from 'react';

type InputLoginProps = {
  label: string;
  id: string;
  type?: string;
  placeholder: string;
};

const InputLogin: React.FC<InputLoginProps> = ({ label, id, type = 'text', placeholder }) => {
  return (
    <div className="mb-6">
      <label
        htmlFor={id}
        className="font-inter text-[20px] font-medium leading-[24px] text-left text-custom-gray2"
      >
        {label}
      </label>
      <input
        type={type}
        id={id}
        className="mt-3 text-custom-gray p-4 w-full border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
        placeholder={placeholder}
      />
    </div>
  );
};

export default InputLogin;
