import React, { FC } from "react";

import bg from '@/public/images/login/bg.jpg'
import mouse1 from '@/public/images/login/mouse1.svg'
import mouse2 from '@/public/images/login/mouse2.svg'
import Logo from '@/public/images/Logo.svg'


import Image from "next/image";
import Link from "next/link";
import { H1 } from "@/components/ui/typography/Heading";
import Text from "@/components/ui/typography/Text";

const Signup: React.FC = () => {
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
      className=" flex justify-center items-center flex-col relative">
      {/* Logo */}
      <Image src={Logo} width={200} alt="Logo" className="absolute -top-8 left-0" />
      {/* SignUp form */}
      <div className="w-full max-w-xl  bg-white-100 rounded-3xl shadow-lg p-8  border border-primary-100 relative ">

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
          <button
            type="submit"
            className="bg-primary-100 text-white-100 py-2 px-4 rounded-lg  hover:bg-primary-90 transition-colors mt-4"
          >
            Sign Up
          </button>
        </form>


      </div >
      <p className="absolute mt-4 text-center text-2xl text-sub-sub-secondary-100 bottom-8">
        have an account ?{" "}
        <Link href="/login" className="text-primary-100 hover:underline">
          Log In
        </Link>
      </p>
    </div >

  );
};

export default Signup;
