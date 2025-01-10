"use client";

import fpass from "@/public/images/password/fpass.svg"
import { H1 } from "@/components/ui/typography/Heading";
import Text from "@/components/ui/typography/Text";
import { PATHS } from "@/constants/paths";


import Image from "next/image";
import Link from "next/link";
import { FormButton } from "@/components/ui/buttons/Button";




const ForgetPasswordPage = () => {
  return <>
    <div className="w-full max-w-4xl mx-auto bg-white-100 rounded-3xl shadow-lg p-8 border border-primary-100 absolute bottom-20">
      <div className="flex flex-col items-center space-y-6">
        {/* Icon */}
        <Image src={fpass} width={100} alt="Forget password icon" />


        <div className="text-center">
          {/* Back */}
          <Link
            href={PATHS.LOGIN}
            className="absolute text-red-dark hover:text-red-extra-light top-0  left-0 p-2 px-4">Back
          </Link>
          {/* Heading */}
          <H1 className="text-primary-100  mb-2">Forget Password</H1>
          <Text size="xl" weight='normal' className="text-secondary-80 ">We will send a reset password to your email</Text>
        </div>

        <form className="w-full max-w-md">
          <div className="mt-4">
            <label
              htmlFor="email"
              className="block text-2xl font-medium text-sub-sub-secondary-100 mb-2 text-left"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter Your Email Address"
              className="w-full px-4 py-2 rounded-md outline-none bg-sub-sub-muted-20 focus:ring-2 focus:ring-primary-100"
              required
            />
          </div>
          <FormButton
            type="submit"
          >
            SEND CODE
          </FormButton>
        </form>
      </div>
    </div></>
};

export default ForgetPasswordPage;
