"use client";
import React from "react";
import RecentProgressCard from "@/components/molecules/RecentProgressCard";
import { RECENT_PROJECTS } from "@/mock/RecentProjects";
import ProgressBar from "@/components/atoms/ProgressBar";

const statusClasses = {
  "In progress": "bg-blue-extra-light-20 text-[#006BA6]",
  completed: "bg-[#BBE2CE80] text-[#129253]",
  pending: "bg-[#F1B32B66] text-[#88610C]",
};

const RecentProjects = () => {
  return (
    <div>
      <h2 className="text-[#494A4C] text-3xl font-semibold mb-6">
        Recent Projects
      </h2>
      <div className="grid grid-cols-[repeat(auto-fill,_minmax(477px,_1fr))] gap-x-[56px] gap-y-[32px]">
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
                percentageLabelColor={"text-[#376BB2]"}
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
