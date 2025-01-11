"use client";

import React from "react";

import mouse1 from '@/public/images/login/mouse1.svg'
import mouse2 from '@/public/images/login/mouse2.svg'


import Image from "next/image";
import Link from "next/link";
import { H1 } from "@/components/ui/typography/Heading";
import Text from "@/components/ui/typography/Text";
import { PATHS } from "@/constants/paths";
import { Button } from "@/components/ui/buttons/Button";
const Signup = () => {
  return (
    <div className="relative w-full mx-auto bg-white-default rounded-3xl p-8 border border-primary-default max-w-md">
      <Text
        weight="normal"
        size="lg"
        className="absolute text-secondary-default top-4 right-5"
      >
        Welcome back
      </Text>

      <div>
        <Image src={mouse1} width={125} height={100} alt="login Icons" className="absolute top-0 -left-20" />
        <Image src={mouse2} width={120} height={100} alt="login Icons" className="absolute -bottom-8  -right-14 " />
      </div>

      <div className="text-center">
        <H1 className="text-primary-default mb-12">Sign Up</H1>
      </div>

      <form className="flex flex-col">
        {/* Name Row */}
        <div className="flex gap-6">
          {/* First Name */}
          <div className="flex flex-col w-1/2">
            <label className="block text-2xl font-medium text-secondary-dark">First Name <span className="text-red-light">*</span></label>
            <input
              type="text"
              placeholder="First Name"
              required
              className="w-full px-4 py-2 mt-1 rounded-md outline-none bg-secondary-light focus:ring-2 focus:ring-teal-500"
            />
          </div>

          {/* Last Name */}
          <div className="flex flex-col w-1/2">
            <label className="block text-2xl font-medium text-secondary-dark">Last Name <span className="text-red-light">*</span></label>
            <input
              type="text"
              required
              placeholder="Last Name"
              className="w-full px-4 py-2 mt-1 rounded-md outline-none bg-secondary-light focus:ring-2 focus:ring-teal-500"
            />
          </div>
        </div>

        {/* Email */}
        <div className="flex flex-col">
          <label className="block text-2xl font-medium text-secondary-dark">Email <span className="text-red-light">*</span></label>
          <input
            type="email"
            required
            placeholder="example@email.com"
            className="w-full px-4 py-2 mt-1 rounded-md outline-none bg-secondary-light focus:ring-2 focus:ring-teal-500"
          />
        </div>

        {/* Date and Location Row */}
        <div className="flex gap-6">
          {/* Date of Birth */}
          <div className="flex flex-col flex-1">
            <label className="block text-2xl font-medium text-secondary-dark">Date OF Birth</label>
            <input
              type="date"
              className="w-full px-4 py-2 mt-1 rounded-md outline-none bg-secondary-light focus:ring-2 focus:ring-teal-500"
            />
          </div>

          {/* Location */}
          <div className="flex flex-col flex-1 ">
            <label className="block text-2xl font-medium text-secondary-dark">Location <span className="text-red-light">*</span></label>
            <input
              type="text"
              required
              placeholder="Ex: Palestine"
              className="w-full px-4 py-2 mt-1 rounded-md outline-none bg-secondary-light focus:ring-2 focus:ring-teal-500"
            />
          </div>
        </div>

        {/* Password */}
        <div className="flex flex-col">
          <label className="block text-2xl font-medium text-secondary-dark">Mobile Number <span className="text-red-light">*</span></label>
          <input
            type="tel"
            required
            placeholder="+970 | 000 000 000"
            className="w-full px-4 py-2 mt-1 rounded-md outline-none bg-secondary-light focus:ring-2 focus:ring-teal-500"
          />
        </div>

        {/* Sign Up Button */}
        <Button
          type="submit"
          className="bg-primary-100 text-white-100 py-2 px-4 rounded-lg  hover:bg-primary-90 transition-colors mt-4"
        >
          Sign Up
        </Button>
      </form>

      <Text size="2xl" className="absolute mt-4 text-center leading-4 text-sub-sub-secondary-100 -bottom-9 left-40">
        have an account ?{" "}
        <Link href={PATHS.LOGIN} className="text-primary-100 hover:underline">
          Log In
        </Link>
      </Text>
    </div >
  );
}

export default Signup;
