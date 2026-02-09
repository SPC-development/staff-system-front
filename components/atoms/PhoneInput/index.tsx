import React, { InputHTMLAttributes } from 'react';
import { Control, Controller, FieldErrors, FieldValues, Path } from 'react-hook-form';

interface IPhoneInput<TFormValue extends FieldValues> extends InputHTMLAttributes<HTMLInputElement> {
  label: Path<TFormValue>;
  errors: FieldErrors<TFormValue>;
  control: Control<TFormValue>;
  className?: string;
}

const PhoneInput = <TFormValue extends FieldValues>({ label, control, errors, className }: IPhoneInput<TFormValue>) => {
  const formatPhone = (input: string) => {
    const numbers = input.replace(/\D/g, '').slice(0, 10);

    if (numbers.length <= 2) {
      return numbers;
    }

    if (numbers.length <= 5) {
      return `${numbers.slice(0, 2)} - ${numbers.slice(2)}`;
    }

    return `${numbers.slice(0, 2)} - ${numbers.slice(2, 5)} - ${numbers.slice(5)}`;
  };

  return (
    <Controller
      name={label}
      control={control}
      render={({ field }) => (
        <input
          {...field}
          className={`px-4 py-3 bg-transparent text-gray-700 w-full text-lg rounded-md outline-offset-4 border ${errors[label]?.message ? 'outline-rose-500 border-rose-500' : 'outline-gray-300 border-gray-300'} ${className}`}
          value={field.value || ''}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => field.onChange(formatPhone(e.target.value))}
          placeholder="00 - 000 - 0000"
          maxLength={15}
        />
      )}
    ></Controller>
  );
};

export default PhoneInput;
