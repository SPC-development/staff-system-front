import Image from "next/image";
import LogoComponent from "@/src/components/LogoComponent";
import StaticImageAuth from "@/src/components/StaticImageAuth";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <LogoComponent />
      <StaticImageAuth direction="left" />
      {children}
      <StaticImageAuth direction="right" />
    </>
  );
}
