import React from 'react';
import { FieldErrors, FieldValues, Path, UseFormRegister } from 'react-hook-form';

interface RadioButtonProps<TFormValue extends FieldValues> {
  name: Path<TFormValue>;
  register: UseFormRegister<TFormValue>;
  errors: FieldErrors<TFormValue>;
  label: string;
  value: string;
  checked?: boolean;
  typeError?: string;
}

const RadioButton = <TFormValue extends FieldValues>({
  label,
  name,
  register,
  value,
  checked,
}: RadioButtonProps<TFormValue>) => {
  return (
    <label className="cursor-pointer w-full relative">
      <input type="radio" checked={checked} value={value} className="peer hidden" {...register(name)} />

      <div
        className="px-4 py-2 text-center rounded-md border text-xl font-medium transition
         bg-gray-100 text-secondary-default border-gray-300
         hover:bg-secondary-default hover:text-white-default
         peer-checked:bg-primary-dark
         peer-checked:border-secondary-default
         peer-checked:text-white-default"
      >
        {label}
      </div>
    </label>
  );
};

export default RadioButton;
