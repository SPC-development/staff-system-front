import React from "react";
import RecentProgressCard from "@/components/molecules/RecentProgressCard";
import ProgressBar from "@/components/atoms/ProgressBar";
import { RECENT_PROJECTS } from "@/mock/RecentProjects";
import { statusClasses, Status } from '@/utils/constants';

const CameCloser = () => {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,_minmax(236px,1fr))]  gap-y-gap-14 ">
      {RECENT_PROJECTS.slice(0,3).map(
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
            statusColor={statusClasses[projectStatus as Status]}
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

            {/* رح اضيف الزر بعد الانتهاء منه */}
          </RecentProgressCard>
        )
      )}
    </div>
  );
};

export default CameCloser;
