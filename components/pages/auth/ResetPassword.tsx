'use client';
import React from 'react';

import rpass from '@/public/images/password/rpass.svg';

import Image from 'next/image';
import Link from 'next/link';
import { H1 } from '@/components/ui/typography/Heading';
import Text from '@/components/ui/typography/Text';
import Button from '@/components/ui/buttons/Button';
import { PATHS } from '@/utils/constants';
import { FormRow, Label, TextInput } from '@/components/ui/forms';

const ResetPassword = () => {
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

        <form className="w-full max-w-md">
          <FormRow className="flex flex-col">
            <Label htmlFor="reset-password">
              Reset password <span className="text-red-light">*</span>
            </Label>
            <TextInput
              type="password"
              id="reset-password"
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
              placeholder="Confirm Password"
              required={true}
            />
          </FormRow>
          <div className="mt-10">
            <Button type="submit" width="full">
              LOG IN
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
