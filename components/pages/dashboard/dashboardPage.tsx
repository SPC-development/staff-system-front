import React from "react";
import CameCloser from "./CameCloser";
import WorkIntegrations from "./WorkIntegrations";
import MeetingReminder from "./MeetingReminder";
import ModernBarChart from "./ModernBarChart";
const dashboardPage = () => {
  return (
    <div className="flex justify-between gap-8 ">
      <div className="flex flex-col gap-6  w-full">
        <ModernBarChart />

        <div className="w-full flex justify-between gap-6 ">
          <MeetingReminder />
          <WorkIntegrations />
        </div>
      </div>

      <div className="w-[40%]">
        <CameCloser />
      </div>
    </div>
  );
};

export default dashboardPage;
