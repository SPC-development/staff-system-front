import HeadingAuth from "@/src/components/HeadingAuth";
import ForgetLogo from "../../../../public/assets/images/auth/forget-logo.png";
import WordComponent from "@/src/components/WordComponent";
import InputLogin from "@/src/components/InputLogin";
import AuthErrorMessage from "@/src/components/AuthErrorMessage";
import AuthButton from "@/src/components/AuthButton";
import TextWithLink from "@/src/components/TextWithLink";

const message = `your password is incorrect or this account doesn’t exist , please try again or reset your password`;

export default function page() {
  return (
    <div
      className="h-screen flex justify-center items-center  bg-custom-light-blue-white shadow-custom-shadow
      flex-col gap-4

    
    "
    >
      <div className="w-585 h-637 bg-white  rounded-[40px] z-10 
      border-[1px]	 border-sky-400 border-solid	 drop-shadow-md	
      ">
        <div className="text-end text mt-6 mr-6 ">
          <WordComponent title="welcome back" color="text-custom-gray" />
        </div>
        <HeadingAuth title="Login" />

        <form className="px-14 pt-16">
          <InputLogin
            label="Email"
            id="email"
            type="email"
            placeholder="Enter your email"
          />

          <InputLogin
            label="Password"
            id="password"
            type="password"
            placeholder="Enter your password"
          />

          <div className="text-end text mt-6  ">
            <WordComponent
              title="forget password ?"
              color="text-custom-brightblue"
            />
          </div>

          <AuthErrorMessage errorMassage={message} />

          <AuthButton nameButton="LOG IN" />
        </form>
      </div>

      <TextWithLink
        questionText="Don't have an account ?"
        linkText="Sign up"
        linkClass="text-custom-sky-blue2"
      />
    </div>
  );
}
