'use client';

import React from 'react';

import rpass from '@/public/images/password/rpass.svg';
import Image from 'next/image';
import Link from 'next/link';
import { H1 } from '@/components/atoms/Heading';
import Text from '@/components/atoms/Text';
import Button from '@/components/atoms/Button';
import { PATHS } from '@/utils/router.helper';
import { useResetPassword } from '@/hooks/useResetPassword';
import FormRow from '@/components/atoms/FormRow';
import Label from '@/components/atoms/Lable';
import TextInput from '@/components/atoms/TextInput';

const ResetPassword = () => {
  const { formData, setFormData, handleSubmit, isLoading, error } = useResetPassword();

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
        <Image src={rpass} width={70} alt="Reset password icon" />
        {/* Back */}

        <div className="text-center mb-14">
          <H1 className="text-primary-default mb-2">Reset Password</H1>
          <Text size="xl" weight="normal" className="text-secondary-default">
            We have sent you a new password, which you
            <br /> must enter to complete login
          </Text>
        </div>

        <form className="w-full max-w-md" onSubmit={handleSubmit}>
          <FormRow className="flex flex-col">
            <Label htmlFor="reset-password">
              Reset password <span className="text-red-light">*</span>
            </Label>
            <TextInput
              type="password"
              id="reset-password"
              name="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="Password"
              required={true}
            />
          </FormRow>
          <FormRow className="flex flex-col">
            <Label htmlFor="confirm-password">
              Confirm password <span className="text-red-light">*</span>
            </Label>
            <TextInput
              type="password"
              id="confirm-password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              placeholder="Confirm Password"
              required={true}
            />
          </FormRow>
          {error && <p className="text-red-light mt-2">{error}</p>}
          <div className="mt-10">
            <Button type="submit" width="full" disabled={isLoading}>
              {isLoading ? 'Processing...' : 'LOG IN'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
