import React from "react";
import CameCloser from "./CameCloser";
import WorkIntegrations from "./WorkIntegrations";
const dashboardPage = () => {
  return (
    <div className="flex justify-between ">
      <div className="w-3/5 ">
        <WorkIntegrations />
      </div>
      <div className="w-max">
        <CameCloser />
      </div>
    </div>
  );
};

export default dashboardPage;
