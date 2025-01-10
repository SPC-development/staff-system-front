import React from "react";
import CameCloser from "./CameCloser";
const dashboardPage = () => {
  return (
    <div className="flex justify-between ">

      <div className="w-3/5 "></div>
      <div className="w-max bg-slate-500">
        <CameCloser />
      </div>

    </div>
  );
};

export default dashboardPage;
