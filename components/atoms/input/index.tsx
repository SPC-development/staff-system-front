import { FieldErrors, FieldValues, Path, UseFormRegister } from 'react-hook-form';
import { InputHTMLAttributes } from 'react';

interface IInputProps<TFormValue extends FieldValues> extends InputHTMLAttributes<HTMLInputElement> {
  label: Path<TFormValue>;
  register: UseFormRegister<TFormValue>;
  errors: FieldErrors<TFormValue>;
  className?: string;
}

const Input = <TFormValue extends FieldValues>({
  label,
  register,
  errors,
  className,
  ...restProps
}: IInputProps<TFormValue>) => {
  return (
    <input
      {...restProps}
      className={`px-4 py-3 bg-transparent w-full text-lg rounded-md outline-offset-4  border ${errors[label]?.message ? 'outline-rose-500 border-rose-500' : 'outline-gray-300 border-gray-300'} ${className}`}
      {...register(label)}
    />
  );
};

export default Input;
