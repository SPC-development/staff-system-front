"use client";
import React from "react";


import rpass from "@/public/images/password/rpass.svg"

import Image from "next/image";
import Link from "next/link";
import { H1 } from "@/components/ui/typography/Heading";
import Text from "@/components/ui/typography/Text";
import { PATHS } from "@/constants/paths";
import { Button } from "@/components/ui/buttons/Button";

const ResetPassword = () => {
  return (
    <div className="relative w-full mx-auto bg-white-default rounded-3xl p-8 border border-primary-default max-w-4xl">
      {/* Back */}
      <Link
        href={PATHS.LOGIN}
        className="absolute text-red-light hover:text-red-extra-light top-0  left-0 p-2 px-4">
          Back
      </Link>
      <div className="flex flex-col items-center">
        {/* Icon */}
        <Image src={rpass} width={70} alt="Reset password icon" />
        {/* Back */}

        <div className="text-center mb-14">
          <H1 className="text-primary-default mb-2">Reset Password</H1>
          <Text size="xl" weight='normal' className="text-secondary-default">We have sent you a new password, which you<br/> must enter to complete login</Text>
        </div>

        <form className="w-full max-w-md">
          <div className="mt-4">
            <label
              htmlFor="resetPassword"
              className="block text-2xl font-medium text-secondary-dark mb-2 text-left"
            >
              reset password
            </label>
            <input
              type="password"
              id="email"
              placeholder="Enter Your Email Address"
              className="w-full px-4 py-2 rounded-md outline-none bg-secondary-light focus:ring-2 focus:ring-primary-100"
              required
            />
          </div>
          <div className="mt-4">
            <label
              htmlFor="confirmPassword"
              className="block text-2xl font-medium text-secondary-dark mb-2 text-left"
            >
              confirm password
            </label>
            <input
              type="password"
              id="email"
              placeholder="Enter Your Email Address"
              className="w-full px-4 py-2 rounded-md outline-none bg-secondary-light focus:ring-2 focus:ring-primary-100"
              required
            />
          </div>
          <Button
            type="submit"
          >
            LOG IN
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
