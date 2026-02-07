import { FieldErrors, Path, UseFormRegister } from 'react-hook-form';
import { InputHTMLAttributes } from 'react';
import { ILoginFormData } from '@/interfaces/LoginFormData';

interface IInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: Path<ILoginFormData>;
  register: UseFormRegister<ILoginFormData>;
  errors: FieldErrors<ILoginFormData>;
}

const Input = ({ label, register, errors, ...restProps }: IInputProps) => {
  return (
    <input
      {...restProps}
      className={`px-4 py-3 bg-transparent w-full text-lg rounded-md outline-offset-4  border ${errors[label]?.message ? 'outline-rose-500 border-rose-500' : 'outline-gray-300 border-gray-300'}`}
      {...register(label)}
    />
  );
};

export default Input;
