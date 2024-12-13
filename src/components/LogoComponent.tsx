import Image from "next/image";
import React from "react";
import LogoImage from "../../public/assets/images/auth/logo-spc.png";

const LogoComponent: React.FC = () => {
  return (
    <div className="absolute mt-[4.25rem] ml-[5.3125rem]">
      <Image src={LogoImage} alt="LogoImage" width={101.99} height={54.67} />
    </div>
  );
};

export default LogoComponent;
