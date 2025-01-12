"use client";
import React from "react";
import RecentProgressCard from "@/components/ui/display/RecentProgressCard";
import { RECENT_PROJECTS } from "@/mock/RecentProjects";
import ProgressBar from "@/components/ui/display/ProgressBar";
import { useRouter } from "next/navigation";
import { PATHS } from "@/constants/paths";

const statusClasses = {
  "In progress": "bg-blue-light text-blue-dark",
  completed: "bg-primary-light text-primary-default",
  pending: "bg-orange-light text-orange-dark",
};

const RecentProjects = () => {
  const router = useRouter();

  const handleClick = (id: any) => {
    router.push(PATHS.PROJECTS.DETAILS.replace("[id]", id));
    console.log(id);
  };

  return (
    <div>
      <h2 className="text-dark text-3xl font-semibold mb-6">
        Recent Projects
      </h2>
      <div className="grid grid-cols-[repeat(auto-fill,_minmax(477px,_1fr))] gap-x-[56px] gap-y-[32px]">
        {RECENT_PROJECTS.map((card) => (
          <RecentProgressCard
            key={card.id}
            deadline={card.deadline}
            projectTitle={card.projectTitle}
            statusColor={statusClasses[card.projectStatus]}
            projectStatusText={card.projectStatus}
            startDate={card.startDate}
            membersNums={card.members}
            onClick={() => handleClick(card.id)}
          >
            <ProgressBar
              title={"Project Progress"}
              titleColor={"text-secondary-default"}
              percentageLabelColor={"text-secondary-default"}
              percentageLabel={`${card.percentageProgress}%`}
              percentage={card.percentage}
              progressBgColor={"bg-blue-light"}
              progressColor={"bg-blue-dark"}
            />
          </RecentProgressCard>
        ))}
      </div>
    </div>
  );
};

export default RecentProjects;
