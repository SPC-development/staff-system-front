import React, { InputHTMLAttributes } from 'react';
import { FieldErrors, Path, UseFormRegister } from 'react-hook-form';
import { ILoginFormData } from '@/interfaces/LoginFormData';
import Input from '@/components/atoms/input';

interface IRowLoginFormProps extends InputHTMLAttributes<HTMLInputElement> {
  label: Path<ILoginFormData>;
  register: UseFormRegister<ILoginFormData>;
  errors: FieldErrors<ILoginFormData>;
}

const RowLoginForm = ({ label, register, errors, ...restProps }: IRowLoginFormProps) => {
  return (
    <div className="flex flex-col gap-1 my-4">
      <label className="text-xl">{label.toUpperCase()}</label>
      <Input {...restProps} errors={errors} label={label} register={register} />
      {errors && <span className="text-lg text-rose-600">{errors[label]?.message}</span>}
    </div>
  );
};

export default RowLoginForm;
