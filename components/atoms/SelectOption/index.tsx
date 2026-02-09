import React, { SelectHTMLAttributes } from 'react';
import { FieldErrors, FieldValues, Path, UseFormRegister } from 'react-hook-form';

export interface IItemSelect {
  label: string;
  value: string;
}

interface ISelectProps<TFormValue extends FieldValues> extends SelectHTMLAttributes<HTMLSelectElement> {
  label: Path<TFormValue>;
  register: UseFormRegister<TFormValue>;
  errors: FieldErrors<TFormValue>;
  data: IItemSelect[];
  className?: string;
}

const SelectOption = <TFormValue extends FieldValues>({
  label,
  register,
  errors,
  data,
  className,
  ...restProps
}: ISelectProps<TFormValue>) => {
  return (
    <select
      className={`px-2 py-3 bg-transparent text-gray-800 text-xl rounded-md outline-offset-4  border ${errors[label]?.message ? 'outline-rose-500 border-rose-500' : 'outline-gray-300 border-gray-300'} ${className}`}
      defaultValue={'Select'}
      {...register(label)}
      {...restProps}
    >
      <option disabled>Select</option>
      {data.map((item) => (
        <option key={item.label} value={item.value}>
          {item.label}
        </option>
      ))}
    </select>
  );
};

export default SelectOption;
