'use client';

import React, { useEffect } from 'react';
import Button from '@/components/atoms/Button';
import { EmployeeFormData, EmploymentStatusOption, countryCodeOption, countryOptions, cityOptions } from './types';
import RowForm from '@/components/molecules/RowForm';
import { useForm } from 'react-hook-form';
import RadioButton from '@/components/molecules/RadioButton';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import SelectRowForm from '@/components/molecules/SelectRowForm';
import PhoneInputRowForm from '@/components/molecules/PhoneInputRowForm';

// Define employment status options locally since they might not be in types.ts
const employmentStatusOptions: EmploymentStatusOption[] = [
  { value: 'fullTime', label: 'Full Time' },
  { value: 'partTime', label: 'Part Time' },
  { value: 'internship', label: 'Internship' },
];

interface EmployeeFormProps {
  initialData?: Partial<EmployeeFormData>;
  onSubmit: (employeeData: EmployeeFormData) => void;
  onCancel?: () => void;
  submitText?: string;
}

const employeeFormSchema: yup.ObjectSchema<EmployeeFormData> = yup.object({
  firstName: yup.string().required('First name is required !!'),
  lastname: yup.string().required('Last name is required !!'),
  email: yup.string().email().required('email'),
  position: yup.string().required('position'),
  phoneNumber: yup.string().required('number'),
  codeCountry: yup
    .string()
    .oneOf(
      countryCodeOption.map((code) => code.value),
      'Code is required !'
    )
    .required('code'),
  dateOfBirth: yup
    .date()
    .transform((value, originalValue) => (originalValue === '' ? null : value))
    .nullable(),
  country: yup.string().oneOf(
    countryOptions.map((country) => country.value),
    'Country is required !'
  ),
  city: yup.string().oneOf(
    cityOptions.map((city) => city.value),
    'City is required !'
  ),
  employeeType: yup.mixed<'freelance' | 'official'>().oneOf(['freelance', 'official']),
  employmentStatus: yup.mixed<'fullTime' | 'partTime' | 'internship'>().oneOf(['fullTime', 'partTime', 'internship']),
  experience: yup.string(),
  contractStartDate: yup
    .date()
    .transform((value, originalValue) => (originalValue === '' ? null : value))
    .nullable(),
  contractEndDate: yup
    .date()
    .min(yup.ref('contractStartDate'), 'End date must be after than start date')
    .transform((value, originalValue) => (originalValue === '' ? null : value))
    .nullable(),
  salary: yup.string(),
  avatar: yup.string(),
});

export function EmployeeForm({ initialData, onSubmit, onCancel, submitText }: EmployeeFormProps) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isLoading },
  } = useForm<EmployeeFormData>({ resolver: yupResolver(employeeFormSchema) });

  // Initialize form
  useEffect(() => {
    if (initialData) {
      reset({ ...initialData });
    }
  }, [initialData, reset]);

  const handleOnSubmit = (data: EmployeeFormData) => {
    console.log('Data submiting ... ');
    onSubmit(data);
  };
  return (
    <form onSubmit={handleSubmit(handleOnSubmit)} className="space-y-8">
      {/* General Section */}

      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-teal-500 border-b border-gray-200 pb-2">General</h2>

        {/* Name Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <RowForm<EmployeeFormData>
            className="text-xl"
            errors={errors}
            label="firstName"
            title="First Name"
            register={register}
          />
          <RowForm<EmployeeFormData>
            className="text-xl"
            errors={errors}
            label="lastname"
            title="Last Name"
            register={register}
          />
        </div>

        {/* Date of Birth */}
        <RowForm<EmployeeFormData>
          errors={errors}
          register={register}
          type="date"
          label="dateOfBirth"
          title="Date of Birth"
        />

        {/* Email */}
        <RowForm<EmployeeFormData> errors={errors} register={register} label="email" title="Email" />

        {/* Phone Number */}
        <PhoneInputRowForm control={control} errors={errors} register={register} />

        {/* Country and City - Changed to text inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SelectRowForm<EmployeeFormData>
            data={countryOptions}
            typeError="Country is required !"
            errors={errors}
            label="country"
            title="Country"
            register={register}
          />

          <SelectRowForm<EmployeeFormData>
            data={cityOptions}
            typeError="City is required !"
            errors={errors}
            label="city"
            title="City"
            register={register}
          />
        </div>
      </div>

      {/* Employment Section */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-teal-500 border-b border-gray-200 pb-2">Employment</h2>

        {/* Position */}
        <RowForm<EmployeeFormData> errors={errors} register={register} label="position" title="Position" />

        {/* Employment Type - Now using global Button components */}
        {/* ['freelance', 'official'] */}
        <div className="flex flex-col gap-2 relative">
          <p className="text-gray-700">Employment Type</p>
          <div className="flex gap-4">
            <RadioButton label="Freelance" value="freelance" name="employeeType" errors={errors} register={register} />
            <RadioButton label="Official" value="official" name="employeeType" errors={errors} register={register} />
          </div>
          {errors['employeeType']?.message && (
            <span className="text-lg text-rose-600 absolute -bottom-6">{errors['employeeType']?.message}</span>
          )}
        </div>

        {/* Employment Status - Now using global Button components */}
        <div className="flex flex-col gap-2 relative">
          <p className="text-gray-700">Employment Status</p>
          <div className="flex gap-4">
            {employmentStatusOptions.map((option) => (
              <RadioButton
                key={option.label}
                label={option.label}
                name="employmentStatus"
                errors={errors}
                value={option.value}
                register={register}
              />
            ))}
          </div>
          {errors['employmentStatus']?.message && (
            <span className="text-lg text-rose-600 absolute -bottom-6">{errors['employmentStatus']?.message}</span>
          )}
        </div>

        {/* Experience */}
        <RowForm<EmployeeFormData> errors={errors} register={register} label="experience" title="Experience" />

        {/* Contract Duration */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <RowForm<EmployeeFormData>
            typeError="Date must be a Date"
            errors={errors}
            register={register}
            label="contractStartDate"
            title="start date"
            type="date"
          />

          <RowForm<EmployeeFormData>
            typeError="Date must be a Date"
            errors={errors}
            register={register}
            label="contractEndDate"
            title="End date"
            type="date"
          />
        </div>

        {/* Salary */}
        <RowForm<EmployeeFormData> errors={errors} register={register} label="salary" title="Salary / Project Rate" />
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 pt-4">
        {onCancel && (
          <Button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            bgColor="secondary"
            bgVariant="light"
            textColor="secondary"
            className="flex-1"
          >
            Cancel
          </Button>
        )}

        <Button
          type="submit"
          disabled={isLoading}
          bgColor="primary"
          bgVariant="dark"
          className={onCancel ? 'flex-1' : 'w-full'}
        >
          {isLoading ? 'Saving...' : submitText}
        </Button>
      </div>
    </form>
  );
}

export default EmployeeForm;
// 'use client';

// import React, { useState, useEffect, ChangeEvent } from 'react';
// import FormRow from '@/components/atoms/FormRow';
// import Button from '@/components/atoms/Button';
// import { EmployeeFormProps, EmployeeFormData, defaultEmployeeFormData, EmploymentStatusOption } from './types';
// import TextInput from '@/components/atoms/TextInput';
// import PhoneInput from '@/components/molecules/PhoneInput';

// // Define employment status options locally since they might not be in types.ts
// const employmentStatusOptions: EmploymentStatusOption[] = [
//   { value: 'fullTime', label: 'Full Time' },
//   { value: 'partTime', label: 'Part Time' },
//   { value: 'internship', label: 'Internship' },
// ];

// export function EmployeeForm({
//   initialData,
//   onSubmit,
//   onCancel,
//   isLoading = false,
//   submitText = 'Save Changes',
// }: EmployeeFormProps) {

//   const [formData, setFormData] = useState<EmployeeFormData>(defaultEmployeeFormData);

//   // Initialize form
//   useEffect(() => {
//     if (initialData) {
//       setFormData((prev: EmployeeFormData) => ({
//         ...defaultEmployeeFormData,
//         ...prev,
//         ...initialData,
//       }));
//     }
//   }, [initialData]);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     onSubmit(formData);
//   };

//   // Generic change handlers
//   const handleChange = (field: keyof EmployeeFormData) => (value: string | ChangeEvent<HTMLInputElement>) => {
//     const newValue = typeof value === 'string' ? value : value.target.value;
//     setFormData((prev: EmployeeFormData) => ({ ...prev, [field]: newValue }));
//   };

//   // // Handle select changes separately
//   // const handleSelectChange = (field: keyof EmployeeFormData) => (e: SelectChangeEvent) => {
//   //   setFormData((prev: EmployeeFormData) => ({ ...prev, [field]: e.target.value }));
//   // };

//   // Handle phone input change
//   const handlePhoneChange = (value: string) => {
//     setFormData((prev: EmployeeFormData) => ({ ...prev, phoneNumber: value }));
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-8">
//       {/* General Section */}
//       <div className="space-y-6">
//         <h2 className="text-lg font-semibold text-teal-500 border-b border-gray-100 pb-2">General</h2>

//         {/* Name Fields */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <FormRow>
//             <label htmlFor="firstName">First Name</label>
//             <TextInput
//               id="firstName"
//               type="text"
//               value={formData.firstName}
//               onChange={handleChange('firstName')}
//               placeholder="Enter First Name"
//               required
//               variant="outlined"
//             />
//           </FormRow>

//           <FormRow>
//             <label htmlFor="lastname">Last Name</label>
//             <TextInput
//               id="lastname"
//               type="text"
//               value={formData.lastname}
//               onChange={handleChange('lastname')}
//               placeholder="Enter Last Name"
//               required
//               variant="outlined"
//             />
//           </FormRow>
//         </div>

//         {/* Date of Birth */}
//         <FormRow>
//           <label htmlFor="dateOfBirth">Date of Birth</label>
//           <TextInput
//             id="dateOfBirth"
//             type="date"
//             value={formData.dateOfBirth || ''}
//             onChange={handleChange('dateOfBirth')}
//             variant="outlined"
//           />
//         </FormRow>

//         {/* Email */}
//         <FormRow>
//           <label htmlFor="email">Email Address</label>
//           <TextInput
//             id="email"
//             type="email"
//             value={formData.email}
//             onChange={handleChange('email')}
//             placeholder="Enter Email Address"
//             required
//             variant="outlined"
//           />
//         </FormRow>

//         {/* Phone Number */}
//         <FormRow>
//           <label htmlFor="phoneNumber">Phone Number</label>
//           <PhoneInput id="phoneNumber" value={formData.phoneNumber} onChange={handlePhoneChange} required />
//         </FormRow>

//         {/* Country and City - Changed to text inputs */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <FormRow>
//             <label htmlFor="country">Country</label>
//             <TextInput
//               id="country"
//               type="text"
//               value={formData.country || ''}
//               onChange={handleChange('country')}
//               placeholder="Enter Country"
//               variant="outlined"
//             />
//           </FormRow>

//           <FormRow>
//             <label htmlFor="city">City</label>
//             <TextInput
//               id="city"
//               type="text"
//               value={formData.city || ''}
//               onChange={handleChange('city')}
//               placeholder="Enter City"
//               variant="outlined"
//             />
//           </FormRow>
//         </div>
//       </div>

//       {/* Employment Section */}
//       <div className="space-y-6">
//         <h2 className="text-base font-semibold text-teal-500 border-b border-gray-100 pb-2">Employment</h2>

//         {/* Position */}
//         <FormRow>
//           <label htmlFor="position">Position</label>
//           <TextInput
//             id="position"
//             type="text"
//             value={formData.position}
//             onChange={handleChange('position')}
//             placeholder="Enter Position"
//             required
//             variant="outlined"
//           />
//         </FormRow>

//         {/* Employee Type */}
//         {/* <FormRow>
//           <label htmlFor="employeeType">Employee Type</label>
//           <SelectInput
//             id="employeeType"
//             value={formData.employeeType}
//             onChange={handleSelectChange("employeeType")}
//             options={employeeTypeOptions}
//             required
//           />
//         </FormRow> */}

//         {/* Employment Type - Now using global Button components */}
//         <FormRow>
//           <label>Employment Type</label>
//           <div className="flex gap-4 w-full">
//             {['freelance', 'official'].map((type) => (
//               <Button
//                 key={type}
//                 type="button"
//                 onClick={() => handleChange('employmentType')(type)}
//                 aria-pressed={formData.employmentType === type}
//                 className="flex-1 justify-center"
//                 bgColor={formData.employmentType === type ? 'primary' : 'secondary'}
//                 bgVariant={formData.employmentType === type ? 'dark' : 'light'}
//                 textColor={formData.employmentType === type ? 'white' : 'secondary'}
//               >
//                 {type.charAt(0).toUpperCase() + type.slice(1)}
//               </Button>
//             ))}
//           </div>
//         </FormRow>

//         {/* Employment Status - Now using global Button components */}
//         <FormRow>
//           <label>Employment Status</label>
//           <div className="flex gap-4 w-full">
//             {employmentStatusOptions.map((option: EmploymentStatusOption) => (
//               <Button
//                 key={option.value}
//                 type="button"
//                 onClick={() => handleChange('employmentStatus')(option.value)}
//                 aria-pressed={formData.employmentStatus === option.value}
//                 className="flex-1 justify-center"
//                 bgColor={formData.employmentStatus === option.value ? 'primary' : 'secondary'}
//                 bgVariant={formData.employmentStatus === option.value ? 'dark' : 'light'}
//                 textColor={formData.employmentStatus === option.value ? 'white' : 'secondary'}
//               >
//                 {option.label}
//               </Button>
//             ))}
//           </div>
//         </FormRow>

//         {/* Experience */}
//         <FormRow>
//           <label htmlFor="experience">Years of Experience</label>
//           <TextInput
//             id="experience"
//             type="text"
//             value={formData.experience || ''}
//             onChange={handleChange('experience')}
//             placeholder="Years of Experience"
//             variant="outlined"
//           />
//         </FormRow>

//         {/* Contract Duration */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <FormRow>
//             <label htmlFor="contractStartDate">Start Date</label>
//             <TextInput
//               id="contractStartDate"
//               type="date"
//               value={formData.contractStartDate || ''}
//               onChange={handleChange('contractStartDate')}
//               variant="outlined"
//             />
//           </FormRow>

//           <FormRow>
//             <label htmlFor="contractEndDate">End Date</label>
//             <TextInput
//               id="contractEndDate"
//               type="date"
//               value={formData.contractEndDate || ''}
//               onChange={handleChange('contractEndDate')}
//               variant="outlined"
//             />
//           </FormRow>
//         </div>

//         {/* Salary */}
//         <FormRow>
//           <label htmlFor="salary">Salary / Project Rate</label>
//           <TextInput
//             id="salary"
//             type="text"
//             value={formData.salary || ''}
//             onChange={handleChange('salary')}
//             placeholder="Salary / Project Rate"
//             variant="outlined"
//           />
//         </FormRow>
//       </div>

//       {/* Action Buttons */}
//       <div className="flex gap-4 pt-4">
//         {onCancel && (
//           <Button
//             type="button"
//             onClick={onCancel}
//             disabled={isLoading}
//             bgColor="secondary"
//             bgVariant="light"
//             textColor="secondary"
//             className="flex-1"
//           >
//             Cancel
//           </Button>
//         )}

//         <Button
//           type="submit"
//           disabled={isLoading}
//           bgColor="primary"
//           bgVariant="dark"
//           className={onCancel ? 'flex-1' : 'w-full'}
//         >
//           {isLoading ? 'Saving...' : submitText}
//         </Button>
//       </div>
//     </form>
//   );
// }

// export default EmployeeForm;
