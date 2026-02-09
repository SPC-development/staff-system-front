import React, { SelectHTMLAttributes } from 'react';
import { FieldErrors, FieldValues, Path, UseFormRegister } from 'react-hook-form';
import SelectOption, { IItemSelect } from '@/components/atoms/SelectOption';

interface IRowFormProps<TFormValue extends FieldValues> extends SelectHTMLAttributes<HTMLSelectElement> {
  label: Path<TFormValue>;
  title?: string;
  register: UseFormRegister<TFormValue>;
  errors: FieldErrors<TFormValue>;
  className?: string;
  typeError?: string;
  data: IItemSelect[];
}

const SelectRowForm = <TFormValue extends FieldValues>({
  label,
  title,
  data,
  register,
  errors,
  className,
  typeError,
  ...restProps
}: IRowFormProps<TFormValue>) => {
  const errorMessage = errors[label]?.message;
  const isTypeError = errors[label]?.type === 'typeError';

  return (
    <div className="flex flex-col gap-1 relative">
      <label className="text-xl text-gray-700">{title}</label>
      <SelectOption<TFormValue>
        {...restProps}
        className={className}
        data={data}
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

export default SelectRowForm;
