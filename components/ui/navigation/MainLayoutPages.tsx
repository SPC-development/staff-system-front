"use client";
import React, { ReactNode } from "react";
import SideBar from "./Sidebar";
import Navbar from "./Navbar";
import ContentWrapper from "./ContentWrapper";

const MainLayoutPaegs = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex bg-gray-100 h-[100%]">
      <aside>
        <SideBar />
      </aside>
      <main className="flex-1 px-gap-17 pt-gap-13 pb-gap-72 w-full min-h-screen">
        <Navbar />
        <section className="bg-white-100  py-[34px] rounded-xl">
        <ContentWrapper className={"mt-7 px-8 py-[34px]"}>
          {children}
        </ContentWrapper>
        </section>
      </main>
    </div>
  );
};

export default React.memo(MainLayoutPaegs);
