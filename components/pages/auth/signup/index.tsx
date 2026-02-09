'use client';

import React, { useEffect } from 'react';

import mouse1 from '@/public/images/login/mouse1.svg';
import mouse2 from '@/public/images/login/mouse2.svg';

import Image from 'next/image';
import Link from 'next/link';
import { H1 } from '@/components/atoms/Heading';
import Text from '@/components/atoms/Text';
import { PATHS } from '@/utils/router.helper';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { ISignupFormData } from '@/interfaces/FormData';
import RowForm from '@/components/molecules/RowForm';
import Button from '@/components/atoms/Button';
import PhoneInputRowForm from '@/components/molecules/PhoneInputRowForm';
import { countryCodeOption } from '../../EmployeesPage/EmployeeForm/types';

const signupSchema: yup.ObjectSchema<ISignupFormData> = yup.object({
  firstName: yup.string().required('First Name is required !!'),
  lastName: yup.string().required('Last Name is required !!'),
  email: yup.string().email().required('Email is required !!'),
  dateOfBirth: yup.date().required('DOB is required !!'),
  location: yup.string().required('Location is required !!'),
  mobileNumber: yup.string().required('Mobile Number is required !!'),
  codeCountry: yup
    .string()
    .oneOf(
      countryCodeOption.map((country) => country.value),
      'code is required !!'
    )
    .required(''),
});

const Signup = () => {
  // const { formData, handleChange, handleSubmit, isLoading, error } = useSignup();
  const {
    register,
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<ISignupFormData>({ resolver: yupResolver(signupSchema) });

  const handleOnSubmit = (data: ISignupFormData) => {
    console.log('Data : ', data);
  };

  useEffect(() => {
    console.log('Errors : ', errors);
  }, [errors]);
  return (
    <div className="relative w-full mt-4 mx-auto bg-white-default rounded-3xl px-8 py-4 border border-primary-default max-w-md">
      <Text weight="normal" size="lg" className="absolute text-secondary-default top-4 right-5">
        Welcome back
      </Text>

      <Image src={mouse1} width={125} height={100} alt="login Icons" className="absolute -top-[3.25rem] -left-16" />
      <Image src={mouse2} width={120} height={100} alt="login Icons" className="absolute -bottom-7 -right-14" />

      <div className="text-center">
        <H1 className="text-primary-default ">Sign Up</H1>
      </div>

      <form className="flex flex-col gap-6" onSubmit={handleSubmit(handleOnSubmit)}>
        {/* Name Row */}
        <div className="flex gap-6">
          {/* First Name */}
          <RowForm<ISignupFormData>
            className={'!py-2'}
            errors={errors}
            title="First Name"
            label="firstName"
            register={register}
          />

          {/* Last Name */}
          <RowForm<ISignupFormData>
            className={'!py-2'}
            errors={errors}
            title="Last Name"
            label="lastName"
            register={register}
          />
        </div>

        {/* Email */}
        <RowForm<ISignupFormData>
          className={'!py-2'}
          errors={errors}
          title="Email"
          label="email"
          type="email"
          register={register}
        />

        {/* Date and Location Row */}
        <div className="flex gap-6">
          {/* Date of Birth */}
          <RowForm<ISignupFormData>
            typeError="Date is required !!"
            className={'!py-2'}
            errors={errors}
            label="dateOfBirth"
            title="Date of Birth"
            type="date"
            register={register}
          />

          {/* Location */}
          <RowForm<ISignupFormData>
            className={'!py-2'}
            errors={errors}
            title="Location"
            label="location"
            register={register}
          />
        </div>

        {/* mobileNumber */}
        {/* <RowForm<ISignupFormData> className={'!py-2'} errors={errors} title='Mobile Number' label="mobileNumber" register={register} /> */}
        <PhoneInputRowForm<ISignupFormData>
          codeCountryLabel="codeCountry"
          phoneNumberLabel="mobileNumber"
          control={control}
          errors={errors}
          register={register}
        />

        {/* Sign Up Button */}
        <Button type="submit" className="mt-4">
          Sign up
        </Button>
      </form>

      <Text size="2xl" className="absolute w-full left-0 text-center leading-4 text-secondary-dark -bottom-8">
        have an account ?{' '}
        <Link href={PATHS.AUTH.LOGIN} className="text-primary-default hover:underline">
          Sign In
        </Link>
      </Text>
    </div>
  );
};

export default Signup;

// 'use client';

// import React from 'react';

// import mouse1 from '@/public/images/login/mouse1.svg';
// import mouse2 from '@/public/images/login/mouse2.svg';

// import Image from 'next/image';
// import Link from 'next/link';
// import { H1 } from '@/components/atoms/Heading';
// import Text from '@/components/atoms/Text';
// import Button from '@/components/atoms/Button';
// import { PATHS } from '@/utils/router.helper';
// import { useSignup } from '@/hooks/useSignup';
// import FormRow from '@/components/atoms/FormRow';
// import TextInput from '@/components/atoms/TextInput';
// import Label from '@/components/atoms/Lable';
// import ErrorMessage from '@/components/atoms/ErrorMessage';
// const Signup = () => {
//   const { formData, handleChange, handleSubmit, isLoading, error } = useSignup();

//   return (
//     <div className="relative w-full mt-4 mx-auto bg-white-default rounded-3xl px-8 py-4 border border-primary-default max-w-md">
//       <Text weight="normal" size="lg" className="absolute text-secondary-default top-4 right-5">
//         Welcome back
//       </Text>

//       <Image src={mouse1} width={125} height={100} alt="login Icons" className="absolute -top-[3.25rem] -left-16" />
//       <Image src={mouse2} width={120} height={100} alt="login Icons" className="absolute -bottom-7 -right-14" />

//       <div className="text-center">
//         <H1 className="text-primary-default ">Sign Up</H1>
//       </div>

//       <form className="flex flex-col" onSubmit={handleSubmit}>
//         {/* Name Row */}
//         <div className="flex gap-6">
//           {/* First Name */}
//           <FormRow className="flex flex-col w-1/2">
//             <Label htmlFor="firstName">
//               First Name <span className="text-red-light">*</span>
//             </Label>
//             <TextInput
//               type="text"
//               id="firstName"
//               name="firstName"
//               placeholder="First Name"
//               required={true}
//               value={formData.firstName}
//               onChange={handleChange}
//             />
//           </FormRow>

//           {/* Last Name */}
//           <FormRow className="flex flex-col w-1/2">
//             <Label htmlFor="lastName">
//               Last Name <span className="text-red-light">*</span>
//             </Label>
//             <TextInput
//               type="text"
//               id="lastName"
//               name="lastName"
//               placeholder="Last Name"
//               required={true}
//               value={formData.lastName}
//               onChange={handleChange}
//             />
//           </FormRow>
//         </div>

//         {/* Email */}
//         <FormRow className="flex flex-col">
//           <Label htmlFor="email">
//             Email <span className="text-red-light">*</span>
//           </Label>
//           <TextInput
//             type="email"
//             id="email"
//             name="email"
//             placeholder="example@email.com"
//             required={true}
//             value={formData.email}
//             onChange={handleChange}
//           />
//         </FormRow>

//         {/* Date and Location Row */}
//         <div className="flex gap-6">
//           {/* Date of Birth */}
//           <div className="flex flex-col flex-1">
//             <label className="text-secondary-dark">Date OF Birth</label>
//             <input
//               type="date"
//               name="birthDate"
//               value={formData.birthDate}
//               onChange={handleChange}
//               className="w-full px-4 py-2 mt-1 rounded-md outline-none bg-secondary-light focus:ring-2 focus:ring-teal-500"
//             />
//           </div>

//           {/* Location */}
//           <div className="flex flex-col flex-1 ">
//             <label className="text-secondary-dark">
//               Location <span className="text-red-light">*</span>
//             </label>
//             <input
//               type="text"
//               name="location"
//               required
//               placeholder="Ex: Palestine"
//               value={formData.location}
//               onChange={handleChange}
//               className="w-full px-4 py-2 mt-1 rounded-md outline-none bg-secondary-light focus:ring-2 focus:ring-teal-500"
//             />
//           </div>
//         </div>

//         {/* mobileNumber */}
//         <div className="flex flex-col">
//           <label className="text-secondary-dark">
//             Mobile Number <span className="text-red-light">*</span>
//           </label>
//           <input
//             type="tel"
//             name="mobileNumber"
//             required
//             placeholder="+970 | 000 000 000"
//             value={formData.mobileNumber}
//             onChange={handleChange}
//             className="w-full px-4 py-2 mt-1 rounded-md outline-none bg-secondary-light focus:ring-2 focus:ring-teal-500"
//           />
//         </div>
//         {error && <ErrorMessage>{(error as any).data?.message || 'Signup failed. Please try again.'}</ErrorMessage>}
//         {/* { console.log(error)} */}

//         {/* Sign Up Button */}
//         <div className="mt-10 w-full">
//           <Button type="submit" width="full" disabled={isLoading}>
//             {isLoading ? 'Signing Up...' : 'Sign Up'}
//           </Button>
//         </div>
//       </form>

//       <Text size="2xl" className="absolute w-full left-0 text-center leading-4 text-secondary-dark -bottom-8">
//         have an account ?{' '}
//         <Link href={PATHS.AUTH.LOGIN} className="text-primary-default hover:underline">
//           Sign In
//         </Link>
//       </Text>
//     </div>
//   );
// };

// export default Signup;
