import Image from "next/image";

import LogoComponent from "@/src/components/LogoComponent";

import LeftButtonImage from "../../../public/assets/images/MaskGroupLeftbutton.png" 
import StaticImageAuth from "@/src/components/StaticImageAuth";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <LogoComponent />
{/* direction */}
      <StaticImageAuth direction="left" />
      {children}
      <StaticImageAuth direction="right" />

    </>
  );
}
