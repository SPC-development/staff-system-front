import React from "react";

import bg from '@/public/images/login/bg.jpg'
import fpass from "@/public/images/password/fpass.svg"
import logo from '@/public/images/logo.svg'

import Image from "next/image";
import Link from "next/link";
import { H1 } from "@/components/ui/typography/Heading";
import Text from "@/components/ui/typography/Text";
import { PATHS } from "@/constants/paths";
import AuthLayout from "../layout";
import ForgetPasswordPage from "@/components/pages/auth/forget-password";


const ForgetPassword: React.FC = () => {
  return (

    <>
      <ForgetPasswordPage />
    </>
  );
};

export default ForgetPassword;