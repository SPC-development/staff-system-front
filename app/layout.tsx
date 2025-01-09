import type { Metadata } from "next";
import React, { ReactNode } from "react";
import "./globals.css";
import theme from "../theme";
import SideBar from "@/components/ui/navigation/Sidebar";
import Navbar from "@/components/ui/navigation/Navbar";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { ThemeProvider } from "@mui/material/styles";
import ContentWrapper from "@/components/ui/navigation/ContentWrapper";

export const metadata: Metadata = {
  title: "SPC",
  description: "Staff Management System",
  icons: {
    icon: "/images/logo.png",
  },
};

const RootLayout = ({ children }: Readonly<{ children: ReactNode }>) => {
  return (
    <html lang="en">
      <body className={`antialiased`}>
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            <div className="flex h-full bg-gray-100">
              <aside>
                <SideBar />
              </aside>
              <main className="flex-1 px-[38px] pt-[30px] pb-[72px] w-full min-h-screen">
                <Navbar />
                <ContentWrapper className="mt-7 px-8 py-[34px]">
                  {children}
                </ContentWrapper>
              </main>
            </div>
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
};

export default RootLayout;
