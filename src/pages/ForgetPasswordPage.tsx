import React from "react";
import WordComponent from "../components/ui/forms/WordComponent";
import HeadingForm from "../components/ui/forms/HeadingForm";
import ForgetLogo from "@auth/forget-logo.png";
import Image from "next/image";
import InputAndLabel from "../components/ui/forms/InputAndLabel";
import Button from "../components/ui/buttons/Button";

const ForgetPasswordPage: React.FC = () => {
  return (
    <div
      className="h-screen flex justify-center items-center  bg-custom-light-blue-white shadow-custom-shadow
      flex-col gap-4    
    "
    >
      <div className="w-1090 h-723 bg-white rounded-[40px] z-10 border-[1px] border-sky-400 border-solid drop-shadow-md">
        <div className="text-left text mt-6 ml-6 ">
          <WordComponent title="back" color="text-red-400" />
        </div>

        <HeadingForm
          title="forget password"
          imageSrc={ForgetLogo}
          imageAlt="ForgetLogo"
          imageHeight={120}
          imageWidth={120}
          message="we will send a reset password  to your email"
        />

        <form className="px-14 pt-16 w-585 m-auto">
          <InputAndLabel
            label="Email"
            id="email"
            type="email"
            placeholder="Enter your email"
          />

          <Button nameButton="send code" />
        </form>
      </div>

      {/* <TextWithLink
        questionText="Don't have an account ?"
        linkText="Sign up"
        linkClass="text-custom-sky-blue2"
      /> */}
    </div>
  );
};

export default ForgetPasswordPage;
