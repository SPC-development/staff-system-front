'use client';

import React from 'react';
import { useState } from 'react';
import { useSignupMutation } from '@/redux/services/authApi';
import { useDispatch } from 'react-redux';
import { setUser } from '@/redux/slices/authSlice';

import mouse1 from '@/public/images/login/mouse1.svg';
import mouse2 from '@/public/images/login/mouse2.svg';

import Image from 'next/image';
import Link from 'next/link';
import { H1 } from '@/components/ui/typography/Heading';
import Text from '@/components/ui/typography/Text';
import Button from '@/components/ui/buttons/Button';
import { FormRow, Label, TextInput } from '@/components/ui/forms';
import { PATHS } from '@/utils/router.helper';
const Signup = () => {
  const dispatch = useDispatch();
  const [signup, { isLoading, error }] = useSignupMutation();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    birthDate: '',
    location: '',
    mobileNumber: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await signup(formData).unwrap();
      dispatch(setUser(response.user));
      console.log('User signed up successfully:', response.user);
    } catch (err) {
      console.error('Signup failed:', err);
    }
  };
  return (
    <div className="relative w-full mx-auto bg-white-default rounded-3xl p-8 border border-primary-default max-w-md">
      <Text weight="normal" size="lg" className="absolute text-secondary-default top-4 right-5">
        Welcome back
      </Text>

      <Image src={mouse1} width={125} height={100} alt="login Icons" className="absolute -top-[3.25rem] -left-16" />
      <Image src={mouse2} width={120} height={100} alt="login Icons" className="absolute -bottom-7 -right-14" />

      <div className="text-center">
        <H1 className="text-primary-default mb-12">Sign Up</H1>
      </div>

      <form className="flex flex-col" onSubmit={handleSubmit}>
        {/* Name Row */}
        <div className="flex gap-6">
          {/* First Name */}
          <FormRow className="flex flex-col w-1/2">
            <Label htmlFor="firstName">
              First Name <span className="text-red-light">*</span>
            </Label>
            <TextInput
              type="text"
              id="firstName"
              name="firstName"
              placeholder="First Name"
              required={true}
              value={formData.firstName}
              onChange={handleChange}
            />
          </FormRow>

          {/* Last Name */}
          <FormRow className="flex flex-col w-1/2">
            <Label htmlFor="lastName">
              Last Name <span className="text-red-light">*</span>
            </Label>
            <TextInput
              type="text"
              id="lastName"
              name="lastName"
              placeholder="Last Name"
              required={true}
              value={formData.lastName}
              onChange={handleChange}
            />
          </FormRow>
        </div>

        {/* Email */}
        <FormRow className="flex flex-col">
          <Label htmlFor="email">
            Email <span className="text-red-light">*</span>
          </Label>
          <TextInput
            type="email"
            id="email"
            name="email"
            placeholder="example@email.com"
            required={true}
            value={formData.email}
            onChange={handleChange}
          />
        </FormRow>

        {/* Date and Location Row */}
        <div className="flex gap-6">
          {/* Date of Birth */}
          <div className="flex flex-col flex-1">
            <label className="block text-2xl font-medium text-secondary-dark">Date OF Birth</label>
            <input
              type="date"
              name="birthDate"
              value={formData.birthDate}
              onChange={handleChange}
              className="w-full px-4 py-2 mt-1 rounded-md outline-none bg-secondary-light focus:ring-2 focus:ring-teal-500"
            />
          </div>

          {/* Location */}
          <div className="flex flex-col flex-1 ">
            <label className="block text-2xl font-medium text-secondary-dark">
              Location <span className="text-red-light">*</span>
            </label>
            <input
              type="text"
              name="location"
              required
              placeholder="Ex: Palestine"
              value={formData.location}
              onChange={handleChange}
              className="w-full px-4 py-2 mt-1 rounded-md outline-none bg-secondary-light focus:ring-2 focus:ring-teal-500"
            />
          </div>
        </div>

        {/* mobileNumber */}
        <div className="flex flex-col">
          <label className="block text-2xl font-medium text-secondary-dark">
            Mobile Number <span className="text-red-light">*</span>
          </label>
          <input
            type="tel"
            name="mobileNumber"
            required
            placeholder="+970 | 000 000 000"
            value={formData.mobileNumber}
            onChange={handleChange}
            className="w-full px-4 py-2 mt-1 rounded-md outline-none bg-secondary-light focus:ring-2 focus:ring-teal-500"
          />
        </div>
        {error && (
          <Text className="text-red-500">{(error as any).data?.message || 'Signup failed. Please try again.'}</Text>
        )}

        {/* Sign Up Button */}
        <div className="mt-10 w-full">
          <Button type="submit" width="full" disabled={isLoading}>
            {isLoading ? 'Signing Up...' : 'Sign Up'}
          </Button>
        </div>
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
