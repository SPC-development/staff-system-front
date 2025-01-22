'use client';

import Dashboard from "@/components/pages/dashboard/Dashboard";
import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import PhoneInput from '@/components/ui/forms/inputs/PhoneInput'
import TextInput from '@/components/ui/forms/inputs/TextInput'
import SelectInput from '@/components/ui/forms/inputs/SelectInput'
import Label from '@/components/ui/forms/Label'



interface FormData {
    firstName: string;
    lastName: string;
    idNumber: string;
    email: string;
    phoneNumber: string;
    dateOfBirth:Date;
    location: string;
    time: string;  
  }

const validationSchema = Yup.object().shape({
    firstName: Yup.string()
      .required(' First Name required')
      .matches(/^[a-zA-Z\s]+$/, 'Name must contain letters only')
      .min(3, 'First Name must be at least 3 characters'),
    lastName: Yup.string()
      .required('Last Name required')
      .matches(/^[a-zA-Z\s]+$/, 'Name must contain letters only')
      .min(3, 'Last Name must be at least 3 characters'),
    idNumber: Yup.string()
      .required('ID Number required')
      .matches(/^\d+$/, 'The ID number must contain only numbers.')
      .length(9, 'The ID number must be 9 digits long.'),
    email: Yup.string()
      .required('Email required')
      .email('Invalid Email address'),
    dateOfBirth: Yup.date()
      .required('Date Of Birth required')
      .max(new Date(), 'Date of birth cannot be in the future')
      .test(
      'age',
      'Must be at least 18 years old',
      (value) => {
        const today = new Date();
        const birthDate = new Date(value);
        const age = today.getFullYear() - birthDate.getFullYear();
        return age >= 18;
      } ),
    phoneNumber: Yup.string()
      .required('Phone Number is required')
      .matches(/^\+?[1-9]\d{0,2}(?:\s?\d{1,4}){1,4}$/, 'Invalid phone number' ),
    location: Yup.string()
      .required('Please select a location'),
    time: Yup.string()
      .required('Please select a time'),
  });

const HomePage = () => {
    
 const { control, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: yupResolver(validationSchema),
    reValidateMode: 'onChange',
  });

  const onSubmit = (data: FormData) => {
    console.log('Data sent:', data.phoneNumber);
  };

  const LocationOptions = [
    { value: 'palestine', label: 'palestine'},
    { value: 'gaza' ,label: ' gaza'},
    { value: 'haifa' ,label: ' haifa'},
  ];

  const TimeOptions = [
    { value: '08:00', label: '08:00 AM'},
    { value: '09:00', label: '09:00 AM'},
    { value: '10:00', label: '10:00 AM'},
    {value:  '11:00', label: '11:00 AM'},
    {value:  '12:00', label:'12:00 AM'},
    {value:  '13:00', label:'13:00 AM'},
    {value:  '14:00', label:'14:00 AM'},

];
  return (

    <>

    <Dashboard />


    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <Label htmlFor="firstName" text="First Name" />
        <Controller
          name="firstName"
          control={control}
          render={({field}) =>(
          <TextInput
            {...field}
            id="firstName"
            value={field.value || ''}
            onChange={(value) => field.onChange(value)}
            type="text"
            placeholder="Inter your first name"
          />
        )}
        />
          {errors.firstName && <span className="text-red-500 text-base font-semibold">{errors.firstName.message}</span>}
      </div>
      <div>
        <Label htmlFor="lastName" text="Last Name"/>
        <Controller
          name="lastName"
          control={control}
          render={({field}) => (
            <TextInput
              {...field}
              id="lastName"
              value={field.value || ''}
              onChange={(value) => field.onChange(value)}
              type="text"
              placeholder="Inter your last name"
            />
          )}
        />

          {errors.lastName && <span className="text-red-500 text-base font-semibold">{errors.lastName.message}</span>}

      </div>

      <div>
          <Label htmlFor="idNumber" text="ID Number" required />
          <Controller
            name="idNumber"
            control={control}
            render={({ field }) => (
              <TextInput
                {...field}
                id="idNumber"
                value={field.value || ''}
                onChange={(value) => field.onChange(value)}
                type="number"
                placeholder=" Inter your id number  "
              />
            )}
          />
          {errors.idNumber && <span className="text-red-500 text-base font-semibold">{errors.idNumber.message}</span>}
        </div>

        <div>
          <Label htmlFor="email" text="Email" required />
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <TextInput
                {...field}
                id="email"
                value={field.value || ''}
                onChange={(value) => field.onChange(value)}
                type="email"
                placeholder=" Inter your email address"
              />
            )}
          />
          {errors.email && <span className="text-red-500 text-base font-semibold">{errors.email.message}</span>}
        </div>

        <div>
          <Label htmlFor="date" text="Date Of Birth"  />
          <Controller
            name="dateOfBirth"
            control={control}
            render={({ field }) => {
              const formattedDate = field.value instanceof Date ? field.value.toISOString().split('T')[0] : '';            return(
              <TextInput
                {...field}
                id="date"
                value={formattedDate}
                onChange={(value) => field.onChange(value)}
                type="date"
                placeholder=" Inter your date"
              />
            );
            }}
          />
          {errors.dateOfBirth && <span className="text-red-500 text-base font-semibold">{errors.dateOfBirth.message}</span>}
        </div>

        <div>
            <Label htmlFor="phoneNumber" text="Mobile Number " required/>

            <Controller
              name="phoneNumber"
              control={control}
              render={({ field }) => (
                <PhoneInput
                  {...field}
                  id="phoneNumber"
                  value={field.value || ''}
                  onChange={(value) => field.onChange(value)}
                  required={true}
                  placeholder="Inter your phone number"
                />
              )}
            />
              {errors.phoneNumber && (
              <span className="text-red-500 text-base font-semibold">{errors.phoneNumber.message}</span>
              )}
        </div>

        <div className="mt-11">
        <Label htmlFor="location" text="Location" />

          <Controller
            name="location"
            control={control}
            render={({ field }) => (
              <SelectInput
                {...field}
                id="location"
                value={field.value || ''}  
                onChange={(value) => field.onChange(value)}
                placeholder="Select your location"
                required={true}
                options={LocationOptions}
              />
            )}
          />
          {errors.location && (
            <p className="text-red-500 text-base font-semibold">{errors.location.message}</p>
          )}
        </div>

        <div className="mt-11">
        <Label htmlFor="time" text="Time" />

          <Controller
            name="time"
            control={control}
            render={({ field }) => (
              <SelectInput
                {...field}
                id="time"
                value={field.value || ''}  
                onChange={(value) => field.onChange(value)}
                placeholder="Select your time"
                required={true}
                options={TimeOptions}
              />
            )}
          />
          {errors.time && (
            <p className="text-red-500 text-base font-semibold">{errors.time.message}</p>
          )}
        </div>


        <div className="flex justify-end">
              <button type="submit" className="bg-primary-dark hover:bg-primary-default text-white-default font-bold py-2 px-4 rounded-lg  my-5 flex justify-end" >
                    Save Changes
              </button>
        </div>
        
  </form>
  </>

  );


}


export default HomePage;
