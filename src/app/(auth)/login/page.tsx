import HeadingForm from "@/src/components/ui/forms/HeadingForm";
import WordComponent from "@/src/components/ui/forms/WordComponent";
import InputAndLabel from "@/src/components/ui/forms/InputAndLabel";
import ValidationMessage from "@/src/components/ui/forms/ValidationMessage";
import Button from "@/src/components/ui/buttons/Button";
import TextWithLink from "@/src/components/ui/forms/TextWithLink";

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
        <HeadingForm title="Login" />

        <form className="px-14 pt-16">
          <InputAndLabel
            label="Email"
            id="email"
            type="email"
            placeholder="Enter your email"
          />

          <InputAndLabel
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

          <ValidationMessage errorMassage={message} />

          <Button nameButton="LOG IN" />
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
