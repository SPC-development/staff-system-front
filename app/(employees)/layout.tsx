import React, { ReactNode } from "react";
import Navbar from "@/components/layoutComponents/Navbar";
import SideBar from "@/components/layoutComponents/Sidebar";

const EmployeesLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="w-1/6 bg-white">
        <SideBar />
      </aside>
      <main className="flex-1 flex flex-col">
        <Navbar />
        <section className="flex-1 p-5">
          <div className="w-full max-w-[95%] mx-auto bg-white rounded-xl p-4">
            {children}
          </div>
        </section>
      </main>
    </div>
  );
};

export default React.memo(EmployeesLayout);
