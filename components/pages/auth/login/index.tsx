'use client';

import React from 'react';
import { useLogin } from './useLogin';

import mouse1 from '@/public/images/login/mouse1.svg';
import mouse2 from '@/public/images/login/mouse2.svg';

import Image from 'next/image';
import Link from 'next/link';
import { H1 } from '@/components/ui/typography/Heading';
import Text from '@/components/ui/typography/Text';
import Button from '@/components/ui/buttons/Button';
import { Label, TextInput, FormRow } from '@/components/ui/forms';
import { PATHS } from '@/utils/router.helper';

const Login = () => {
  const { formData, handleChange, handleSubmit, isLoading, errorMessage } = useLogin();


  return (
    <div className="relative w-full mx-auto bg-white-default rounded-3xl p-8 border border-primary-default max-w-md">
      <Text weight="normal" size="lg" className="absolute text-secondary-default top-4 right-5">
        Welcome back
      </Text>
      <Image src={mouse1} width={110} height={100} alt="login Icons" className="absolute -top-11 -left-16" />
      <Image src={mouse2} width={110} height={100} alt="login Icons" className="absolute -bottom-7 -right-14" />

      <div className="text-center">
        <H1 className="text-primary-default mb-12">LogIn</H1>
      </div>

      <form className="mt-6 pb-2" onSubmit={handleSubmit}>
        <FormRow className="mt-4 pb-2">
          <Label htmlFor="email">Email</Label>
          <TextInput
            type="email"
            id="email"
            name="email"
            value={formData.email}
            placeholder="Enter Your Email Address"
            required={true}
            onChange={handleChange}
          />
        </FormRow>
        <FormRow className="mt-4 pb-2">
          <Label htmlFor="password">Password</Label>
          <TextInput
            type="password"
            id="password"
            name="password"
            value={formData.password}
            placeholder="Enter Your Password"
            required={true}
            onChange={handleChange}
          />
        </FormRow>

        <div className="text-right">
          <Link href={PATHS.AUTH.FORGET_PASS} className="text-xl text-primary-default hover:underline">
            Forget password?
          </Link>
        </div>

        {errorMessage && <Text className="text-red-500 mt-2">{errorMessage}</Text>}

        <div className="mt-10 w-full">
          <Button type="submit" width="full" disabled={isLoading}>
            {isLoading ? 'Logging In...' : 'Login'}
          </Button>
        </div>

        <div className="mt-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <Text weight="bold" size="sm" className="mb-2 text-secondary-default">Mock Credentials:</Text>
          <div className="space-y-1">
            <Text size="xs">Owner: owner@example.com / password123</Text>
            <Text size="xs">PM: pm@example.com / password123</Text>
            <Text size="xs">Employee: employee@example.com / password123</Text>
          </div>
        </div>
      </form>

      <Text size="2xl" className="absolute w-full left-0 text-center leading-4 text-secondary-dark -bottom-8">
        Don&apos;t Have An Account ?{'  '}
        <Link href={PATHS.AUTH.SIGNUP} className="text-primary-default hover:underline">
          Sign Up
        </Link>
      </Text>
    </div>
  );
};

export default Login;
