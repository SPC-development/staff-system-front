"use client";
import React, { FC } from "react";

import bg from '@/public/images/login/bg.jpg'
import mouse1 from '@/public/images/login/mouse1.svg'
import mouse2 from '@/public/images/login/mouse2.svg'
import logo from '@/public/images/logo.svg'


import Image from "next/image";
import Link from "next/link";
import { H1 } from "@/components/ui/typography/Heading";
import Text from "@/components/ui/typography/Text";
import { PATHS } from "@/constants/paths";
import { FormButton } from "@/components/ui/buttons/Button";

const LoginPage = () => {
  return <>
    < div className="w-full max-w-md bg-white-100 rounded-3xl shadow-lg p-8 border border-primary-100 relative bottom-10" >
      <div>
        <Image
          src={mouse1}
          width={110}
          height={100}
          alt="login Icons"
          className="absolute -top-16 -left-16"
        />
        <Image
          src={mouse2}
          width={110}
          height={100}
          alt="login Icons"
          className="absolute -bottom-9 -right-14"
        />
      </div>

      <div className="text-center">
        <H1 className="text-primary-100">LogIn</H1>
        <Text
          weight="normal"
          size="lg"
          className="absolute text-secondary-80 mt-1 top-3 right-5"
        >
          Welcome back
        </Text>
      </div>

      <form className="mt-6">
        {/* Email */}
        <div className="mt-4 pb-2">
          <label
            htmlFor="email"
            className="block text-2xl font-medium text-sub-sub-secondary-100"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            placeholder="Enter Your Email Address"
            className="w-full px-4 py-2 mt-1 rounded-md outline-none bg-sub-sub-muted-20 focus:ring-2 focus:ring-teal-500"
            required
          />
        </div>

        {/* Password */}
        <div className="mt-4 pb-4">
          <label
            htmlFor="password"
            className="block text-2xl font-medium text-sub-sub-secondary-100"
          >
            Password
          </label>
          <input
            type="password"
            id="password"
            placeholder="Enter Your Password"
            className="w-full px-4 py-2 mt-1 bg-sub-sub-muted-20 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
            required
          />
        </div>

        {/* Forgot Password */}
        <div className="text-right">
          <Link
            href={PATHS.FORGET_PASS}
            className="text-xl text-primary-100 hover:underline"
          >
            Forget password?
          </Link>
        </div>

        {/* Log In Button */}
        <FormButton
          type="submit"
        >
          LOG IN
        </FormButton>
      </form>

      <p className="absolute mt-4 text-center text-2xl text-gray-600 -bottom-10 left-16">
        Don't Have An Account?{" "}
        <Link href={PATHS.SIGNUP} className="text-teal-600 hover:underline">
          Sign Up
        </Link>
      </p>
    </div >
  </>;

};

export default LoginPage;
