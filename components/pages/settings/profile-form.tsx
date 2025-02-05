import React from 'react';
import { useForm } from 'react-hook-form';
import { TextInput, FormRow, Label, PhoneInput } from '@/components/ui/forms';
import Button from '@/components/ui/buttons/Button';

const ProfileForm = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data: any) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full m-0 bg-white">
      <div className="flex gap-4 w-full">
        <FormRow className="w-full">
          <Label htmlFor="firstName">First Name</Label>
          <TextInput type={'text'} id="firstName" {...register('firstName')} value="Ahmed" />
        </FormRow>
        <FormRow className="w-full">
          <Label htmlFor="lastName">Last Name</Label>
          <TextInput type={'text'} id="lastName" {...register('lastName')} value="Safi" />
        </FormRow>
      </div>
      <div className="flex gap-4 w-full">
        <FormRow className="w-full">
          <Label htmlFor="dob">Date Of Birth</Label>
          <TextInput id="dob" type="date" {...register('dob')} value="1999-11-22" />
        </FormRow>
        <FormRow className="w-full">
          <Label htmlFor="location">Location</Label>
          <TextInput type={'text'} id="location" {...register('location')} value="Palestine" />
        </FormRow>
      </div>
      <FormRow>
        <Label required htmlFor="email">
          Email
        </Label>
        <TextInput type={'email'} id="email" {...register('email')} value="ahmed12@gmail.com" required />
      </FormRow>
      <FormRow>
        <Label required htmlFor="mobile">
          Mobile Number
        </Label>
        <PhoneInput
          label={'Mobile Number'}
          id="mobile"
          {...register('mobile')}
          onChange={() => {}}
          value="+972 599 091 287"
          required
        />
      </FormRow>
      <FormRow>
        <Label required htmlFor="idNumber">
          ID Number
        </Label>
        <TextInput type={'number'} id="idNumber" {...register('idNumber')} value="12458705" required />
      </FormRow>
      <div className="flex justify-end mt-4 mb-4">
        <Button type="submit" bgColor="primary" textWeight="semibold">
          Save Changes
        </Button>
      </div>
    </form>
  );
};

export default ProfileForm;
