"use client";

import fpass from "@/public/images/password/fpass.svg"
import { H1 } from "@/components/ui/typography/Heading";
import Text from "@/components/ui/typography/Text";


import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/buttons/Button";
import { PATHS } from "@/utils/constants";




const ForgetPassword = () => {
  
  return (
    <div className="relative w-full mx-auto bg-white-default rounded-3xl p-8 border border-primary-default max-w-4xl">
      {/* Back */}
      <Link
        href={PATHS.AUTH.LOGIN}
        className="absolute text-red-light hover:text-red-extra-light top-0  left-0 p-2 px-4">
          Back
      </Link>
      <div className="flex flex-col items-center">
        {/* Icon */}
        <Image src={fpass} width={100} alt="Forget password icon" />

        <div className="text-center mb-14">
          {/* Heading */}
          <H1 className="text-primary-default mb-2">Forget Password</H1>
          <Text size="xl" weight='normal' className="text-secondary-default">We will send a reset password to your email</Text>
        </div>

        <form className="w-full max-w-md">
          <div className="mt-4">
            <label
              htmlFor="email"
              className="block text-2xl font-medium text-secondary-dark mb-2 text-left"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter Your Email Address"
              className="w-full px-4 py-2 rounded-md outline-none bg-secondary-light focus:ring-2 focus:ring-primary-100"
              required
            />
          </div>
          <Button type="submit">SEND CODE</Button>
        </form>
      </div>
    </div>
  );
};

export default ForgetPassword;
