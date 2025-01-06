import React from "react";
import CameCloserProjectsCard from "./cameCloserProjectsCard";

import CameCloserInfo from "./cameCloserInfo";
const ManagerDashboard = () => {
  return (
    <div>

      <CameCloserInfo  />
      
      

      <div className="w-fit flex flex-col gap-y-8">
        <CameCloserProjectsCard
          title="Website Redesign"
          deadline="20 September"
          startDate="10 May 2024"
          members="4 members"
          progress={{
            title: "Project progress",
            value: "75%",
            colorVal: "text-success-600",
            textWeig: "semibold",
          }}
          status={{
            title: "completed",
            width: "54px",
            textColor: "primary-700",
            bgColor: "bg-primary-50",
            size: "[8px]",
          }}
          butnIno={{
            btnTitle: "4 days left",
            btnWidth: "fit",
            btnBg: "bg-danger-400",
            btnTextColor: "text-white-100",
          }}
        />
        <CameCloserProjectsCard
          title="Website Redesign"
          deadline="20 September"
          startDate="10 May 2024"
          members="4 members"
          progress={{
            title: "Project progress",
            value: "75%",
            colorVal: "text-success-600",
            textWeig: "semibold",
          }}
          status={{
            title: "completed",
            width: "54px",
            textColor: "primary-700",
            bgColor: "bg-primary-50",
            size: "[8px]",
          }}
          butnIno={{
            btnTitle: "4 days left",
            btnWidth: "fit",
            btnBg: "bg-orange-100",
            btnTextColor: "text-white-100",
          }}
        />
        <CameCloserProjectsCard
          title="Website Redesign"
          deadline="20 September"
          startDate="10 May 2024"
          members="4 members"
          progress={{
            title: "Project progress",
            value: "75%",
            colorVal: "text-success-600",
            textWeig: "semibold",
          }}
          status={{
            title: "completed",
            width: "54px",
            textColor: "primary-700",
            bgColor: "bg-primary-50",
            size: "[8px]",
          }}
          butnIno={{
            btnTitle: "4 days left",
            btnWidth: "fit",
            btnBg: "bg-primary-600",
            btnTextColor: "text-white-100",
          }}
        />
      </div>
    </div>
  );
};

export default ManagerDashboard;
