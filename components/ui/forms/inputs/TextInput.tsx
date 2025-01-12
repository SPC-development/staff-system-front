'use client'; 

import React from 'react';
import Label from '../Label';
import { InputTypes } from '@/utils/types';


interface InputProps {
    id: string;
    InputType: InputTypes;
    placeholder?: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    className?: string;
    bgColor?: string;
    textColor?: string;
    borderRadius?: string;
    icon?: React.ReactNode; 
    required?: boolean;
    labelColor?: string;
    label: string;
    prefix?: string; // لتحديد المقدمة في حقل رقم الهاتف
    options?: string[]; 
    register?: any;
    error?: string | undefined;
  }
  
  const TextInput: React.FC<InputProps> = ({
    id,
    InputType, //في حال لم يتم تحديد نوع الحقللهف
    placeholder = "",
    onChange,
    className = "",
    bgColor = "",
    textColor = "",
    borderRadius = "",
    icon,
    required = false,
    labelColor,
    label,
    prefix,
    options = [],
    register,
    error,
    
  }) => {
    return (
      <div className="relative flex flex-col">

         {/* استخدام مكون Label هنا */}
        <Label htmlFor={id} text={label} required={required} textColor={labelColor} />
    
        {/* الحقل */}
        <input
          id={id}
          type={InputType}
          placeholder={placeholder}
          onChange={onChange}
          className={`h-1g4  py-2 pl-4 pr-4 focus:outline-none border-none ${bgColor} ${textColor} ${borderRadius} ${className} ${InputType === "tel" && prefix ? "pl-[100px]" : "" } ${
            error ? "border-red-500" : "border-gray-300"
          }`}
          {...register}
        />
        {/* الأيقونة */}
        {icon && (
          <div className={`absolute top-11 right-4 text-sub-sub-gray-100`}>
            {icon}
          </div>
        )}


        {/* إذا كان النوع هو رقم الهاتف، نعرض المقدمة */}
        {InputType === "tel" && prefix && (
          <div>
          {<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-5 text-gray-500  absolute left-4 top-[73%] transform -translate-y-1/2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 9.75l-7.5 7.5-7.5-7.5" />
          </svg>}
          <span className={`absolute left-9 top-10  pr-4 text-sub-sub-gray-100  border-r border-sub-sub-primary-100 `}>
            {prefix} 
          </span>
          
          </div>
          
        )}


      {/* Error Message */}
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}

      </div>
    );
  };
  
  export default TextInput;