import React, { InputHTMLAttributes } from 'react';
import { FieldErrors, FieldValues, Path, UseFormRegister } from 'react-hook-form';
import Input from '@/components/atoms/input';

interface IRowFormProps<TFormValue extends FieldValues> extends InputHTMLAttributes<HTMLInputElement> {
  label: Path<TFormValue>;
  title?: string;
  register: UseFormRegister<TFormValue>;
  errors: FieldErrors<TFormValue>;
  className?: string;
  typeError?: string;
}

const RowForm = <TFormValue extends FieldValues>({
  label,
  title,
  register,
  errors,
  className,
  typeError,
  ...restProps
}: IRowFormProps<TFormValue>) => {
  const errorMessage = errors[label]?.message;
  const isTypeError = errors[label]?.type === 'typeError';

  return (
    <div className="flex flex-col gap-1 relative w-full">
      <label className="text-xl text-gray-700">{title}</label>
      <Input
        {...restProps}
        className={`text-gray-800 ${className} `}
        errors={errors}
        label={label}
        register={register}
      />
      {isTypeError ? (
        <span className="text-lg text-rose-600 absolute -bottom-6">{typeError}</span>
      ) : (
        errorMessage && <span className="text-lg text-rose-600 absolute -bottom-6">{String(errorMessage)}</span>
      )}
    </div>
  );
};

export default RowForm;
