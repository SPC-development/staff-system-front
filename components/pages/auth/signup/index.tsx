"use client";
import React, { FC } from "react";

import mouse1 from '@/public/images/login/mouse1.svg'
import mouse2 from '@/public/images/login/mouse2.svg'
import logo from '@/public/images/logo.svg'


import Image from "next/image";
import Link from "next/link";
import { H1 } from "@/components/ui/typography/Heading";
import Text from "@/components/ui/typography/Text";
import { PATHS } from "@/constants/paths";
import { FormButton } from "@/components/ui/buttons/Button";
const SignupPage = () => {
  return <>
    {/* SignUp form */}
    <div className="w-full max-w-xl  bg-white-100 rounded-3xl shadow-lg p-8  border border-primary-100 absolute bottom-16">

      <div>
        <Image src={mouse1} width={125} height={100} alt="login Icons" className="absolute top-0 -left-20" />
        <Image src={mouse2} width={120} height={100} alt="login Icons" className="absolute -bottom-8  -right-14 " />
      </div>

      <div className="text-center mt-5 mb-8">
        <H1 className="text-4xl font-bold text-primary-100">Sign Up</H1>
        <Text className="absolute text-secondary-80 mt-1 top-3 right-5">Welcome back</Text>
      </div>
      <form className="flex flex-col gap-4">
        {/* Name Row */}
        <div className="flex gap-6 ">
          {/* First Name */}
          <div className="flex flex-col flex-1">
            <label className="text-xl text-sub-sub-secondary-100 mb-1">First Name <span className="text-red-dark">*</span></label>
            <input
              type="text"
              placeholder="First Name"
              required
              className="px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary-100"
            />
          </div>

          {/* Last Name */}
          <div className="flex flex-col flex-1">
            <label className="text-xl text-sub-sub-secondary-100 mb-1">Last Name <span className="text-red-dark">*</span></label>
            <input
              type="text"
              required
              placeholder="Last Name"
              className="px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary-100"
            />
          </div>
        </div>

        {/* Email */}
        <div className="flex flex-col">
          <label className="text-xl text-sub-sub-secondary-100 mb-1">Email <span className="text-red-dark">*</span></label>
          <input
            type="email"
            required
            placeholder="example@email.com"
            className="px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary-100"
          />
        </div>

        {/* Date and Location Row */}
        <div className="flex gap-6">
          {/* Date of Birth */}
          <div className="flex flex-col flex-1">
            <label className="text-xl text-sub-sub-secondary-100 mb-1">Date OF Birth</label>
            <input
              type="date"
              className="px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary-100"
            />
          </div>

          {/* Location */}
          <div className="flex flex-col flex-1 ">
            <label className="text-xl text-sub-sub-secondary-100 mb-1">Location <span className="text-red-dark">*</span></label>
            <input
              type="text"
              required
              placeholder="Ex: Palestine"
              className="px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary-100"
            />
          </div>
        </div>

        {/* Password */}
        <div className="flex flex-col">
          <label className="text-xl text-sub-sub-secondary-100 mb-1">Mobile Number <span className="text-red-dark">*</span></label>
          <input
            type="tel"
            required
            placeholder="+970 | 000 000 000"
            className="px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary-100"
          />
        </div>

        {/* Sign Up Button */}
        <FormButton
          type="submit"
          className="bg-primary-100 text-white-100 py-2 px-4 rounded-lg  hover:bg-primary-90 transition-colors mt-4"
        >
          Sign Up
        </FormButton>
      </form>

      <Text size="2xl" className="absolute mt-4 text-center leading-4 text-sub-sub-secondary-100 -bottom-9 left-40">
        have an account ?{" "}
        <Link href={PATHS.LOGIN} className="text-primary-100 hover:underline">
          Log In
        </Link>
      </Text>
    </div >

  </>
};

export default SignupPage;
