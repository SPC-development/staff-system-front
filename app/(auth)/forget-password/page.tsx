import React from "react";

import bg from '@/public/images/login/bg.jpg'
import Fpass from "@/public/images/password/Fpass.svg"
import Logo from '@/public/images/Logo.svg'

import Image from "next/image";
import Link from "next/link";
import { H1 } from "@/components/ui/typography/Heading";
import Text from "@/components/ui/typography/Text";


const ForgetPassword: React.FC = () => {
  return (
    <div
      style={{
        backgroundImage: `url(${bg.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height: "100vh",
        width: "100vw",
      }}
      className="flex justify-center items-center"
    >
      {/* Logo */}
      <Image src={Logo} width={200} alt="Logo" className="absolute top-0 left-2" />

      <div className="w-full max-w-3xl mx-auto bg-white-100 rounded-3xl shadow-lg p-8 border border-primary-100">
        <div className="flex flex-col items-center space-y-6">
          {/* Icon */}
          <Image src={Fpass} width={100} alt="Forget password icon" />


          <div className="text-center">
            {/* Back */}
            <Link
              href={'/login'}
              className="absolute text-red-dark hover:text-red-extra-light top-32  left-96 p-2 px-4">Back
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
            <button
              type="submit"
              className="w-full px-4 py-2 mt-10 text-white-100  bg-sub-sub-primary-100 rounded-md hover:bg-primary-100"
            >
              SEND CODE
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ForgetPassword;