'use client';

import React from 'react';
import fpass from '@/public/images/password/fpass.svg';
import { H1 } from '@/components/atoms/Heading';
import Text from '@/components/atoms/Text';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/atoms/Button';
import { PATHS } from '@/utils/router.helper';
import { useForgetPassword } from '@/hooks/useForgetPassword';
import FormRow from '@/components/atoms/FormRow';
import Label from '@/components/atoms/Lable';
import TextInput from '@/components/atoms/TextInput';
import ErrorMessage from '@/components/atoms/ErrorMessage';

const ForgetPassword = () => {
  const { email, setEmail, handleSubmit, isLoading, error } = useForgetPassword();

  return (
    <div className="relative w-full mx-auto bg-white-default rounded-3xl p-8 border border-primary-default max-w-4xl">
      {/* Back */}
      <Link
        href={PATHS.AUTH.LOGIN}
        className="absolute text-red-light hover:text-red-extra-light top-0  left-0 p-2 px-4"
      >
        Back
      </Link>
      <div className="flex flex-col items-center">
        {/* Icon */}
        <Image src={fpass} width={100} alt="Forget password icon" />

        <div className="text-center mb-14">
          {/* Heading */}
          <H1 className="text-primary-default mb-2">Forget Password</H1>
          <Text size="xl" weight="normal" className="text-secondary-default">
            We will send a reset password to your email
          </Text>
        </div>

        <form className="w-full max-w-md" onSubmit={handleSubmit}>
          <FormRow className="mt-4">
            <Label htmlFor="email">Email</Label>
            <TextInput
              type="email"
              id="email"
              placeholder="Enter Your Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required={true}
            />
          </FormRow>
          {error && <ErrorMessage>{error}</ErrorMessage>}
          <div className="mt-10">
            <Button type="submit" width="full" disabled={isLoading}>
              {isLoading ? 'Processing...' : 'SEND CODE'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ForgetPassword;
