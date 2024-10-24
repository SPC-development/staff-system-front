  import type { Metadata } from "next";
  import "./globals.css";

  export const metadata: Metadata = {
    title: "SPC",
    description: "Staff Management System",
    icons: {
      icon: "/main-logo.png",
    },
  };

  export default function RootLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
    return (
      <html lang="en">
        <body
          className={`antialiased`}
        >
          {children}
        </body>
      </html>
    );
  }
