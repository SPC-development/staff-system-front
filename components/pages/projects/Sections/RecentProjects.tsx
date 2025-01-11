"use client";
import React from "react";
import RecentProgressCard from "@/components/molecules/RecentProgressCard";
import { RECENT_PROJECTS } from "@/mock/RecentProjects";
import ProgressBar from "@/components/atoms/ProgressBar";

const statusClasses: { [key: string]: string }  = {
  "In progress": "bg-blue-extra-light-20 text-blue-extra-light",
  completed: "bg-sub-sub-primary-completed-light text-primary-completed-light",
  pending: "bg-orange-pending-light text-orange-dark",
};


const RecentProjects = () => {
  return (
    <div>
      <h2 className="text-darkest text-3xl font-semibold mb-6">
        Recent Projects
      </h2>
      <div className="grid grid-cols-[repeat(auto-fill,_minmax(477px,_1fr))] gap-x-gap-56 gap-y-gap-14">
        {RECENT_PROJECTS.map(
          ({
            id,
            deadline,
            projectTitle,
            projectStatus,
            startDate,
            members,
            percentageProgress,
            percentage,
          }) => (
            <RecentProgressCard
              key={id}
              deadline={deadline}
              projectTitle={projectTitle}
              statusColor={statusClasses[projectStatus]}
              projectStatusText={projectStatus}
              startDate={startDate}
              membersNums={members}
            >
              <ProgressBar
                title={"Project Progress"}
                titleColor={"text-sub-sub-gray-100"}
                percentageLabelColor={"text-blue-dark-20"}
                percentageLabel={`${percentageProgress}%`}
                percentage={percentage}
                progressBgColor={"bg-blue-extra-light-20"}
                progressColor={"bg-[#006BA6]"}
              />
            </RecentProgressCard>
          )
        )}
      </div>
    </div>
  );
};

export default RecentProjects;
