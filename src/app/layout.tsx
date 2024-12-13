import type { Metadata } from "next";
import "./globals.css";

<<<<<<< HEAD
  export const metadata: Metadata = {
    title: "SPC",
    description: "Staff Management System",
    icons: {
      icon: "/images/logo.png",
    },
  };
=======
export const metadata: Metadata = {
  title: "SPC",
  description: "Staff Management System",
  icons: {
    icon: "/Group.png",
  },
};
>>>>>>> 911f84c (Prettier code)

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased`}>{children}</body>
    </html>
  );
}
