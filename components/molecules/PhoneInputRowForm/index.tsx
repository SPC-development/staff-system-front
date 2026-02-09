import React, { SelectHTMLAttributes } from 'react';
import { Control, FieldErrors, FieldValues, Path, UseFormRegister } from 'react-hook-form';
import SelectOption from '@/components/atoms/SelectOption';
import PhoneInput from '@/components/atoms/PhoneInput';
import { countryCodeOption } from '@/components/pages/EmployeesPage/EmployeeForm/types';

interface IRowFormProps<TFormData extends FieldValues> extends SelectHTMLAttributes<HTMLSelectElement> {
  register: UseFormRegister<TFormData>;
  errors: FieldErrors<TFormData>;
  codeCountryLabel: Path<TFormData>;
  phoneNumberLabel: Path<TFormData>;
  control: Control<TFormData>;
  className?: string;
}

const PhoneInputRowForm = <TFormData extends FieldValues>({
  register,
  codeCountryLabel,
  phoneNumberLabel,
  control,
  errors,
  className,
  ...restProps
}: IRowFormProps<TFormData>) => {
  const errorMessage = errors[codeCountryLabel]?.message || errors[phoneNumberLabel]?.message;

  return (
    <div className="flex flex-col gap-1 relative">
      <p className="text-gray-700">Phone Number</p>
      <div className={`flex gap-2 border rounded-lg ${errorMessage ? 'border-rose-500' : 'border-gray-300'}`}>
        <SelectOption<TFormData>
          data={countryCodeOption}
          errors={errors}
          label={codeCountryLabel}
          register={register}
          className={`!border-0 !border-none !rounded-none !outline-offset-0 !outline-none ${className}`}
          {...restProps}
        />
        <PhoneInput<TFormData>
          className="text-xl !border-0 !border-none !rounded-none !outline-offset-0 !outline-none"
          control={control}
          errors={errors}
          label={phoneNumberLabel}
        />
      </div>
      {errorMessage && <span className="text-lg text-rose-600 absolute -bottom-6">{String(errorMessage)}</span>}
    </div>
  );
};

export default PhoneInputRowForm;
