"use client";
import ProgressBar from "@/components/ui/display/ProgressBar";
import ProjectStatusSpan from "@/components/ui/display/Badge";
import MyTasksCard from "@/components/ui/display/TaskCard";
import { STATUS_CLASS_MAPPER } from "@/utils/constants";
import React from "react";

const ProjectTasks = () => {
  return (
    <div>
      <header className="flex items-center justify-between gap-2">
        <h1 className="text-blue-800 text-4xl font-semibold">UIUX Design</h1>
        <div className="flex items-center gap-3">
          <ProjectStatusSpan newClasses="bg-sky-100 text-xl font-normal text-black">
            1 may 2024
          </ProjectStatusSpan>
          <span className="text-sky-400 text-3xl font-semibold">-</span>
          <ProjectStatusSpan newClasses="bg-sky-100 text-xl font-normal text-black">
            15 may 2024
          </ProjectStatusSpan>
        </div>
      </header>
      <div className="flex justify-between mt-14 mb-16">
        <MyTasksCard
          taskName={"Sketch"}
          taskCardColor={STATUS_CLASS_MAPPER.COMPETED}
        />
        <MyTasksCard
          taskName={"WireFrame"}
          taskCardColor={STATUS_CLASS_MAPPER.COMPETED}
        />
        <MyTasksCard
          taskName={"UI Design"}
          taskCardColor={STATUS_CLASS_MAPPER.UI_DESIGN}
        />
        <MyTasksCard
          taskName={"Prototype"}
          taskCardColor={STATUS_CLASS_MAPPER.PROTOTYPE}
        />
      </div>
      <ProgressBar
        title={"your Progress"}
        titleColor={"text-gray-800"}
        percentageLabelColor={"text-gray-800"}
        percentageLabel={`65%`}
        percentage={"65"}
        progressBgColor={"bg-blue-100"}
        progressColor={"bg-[#006BA6]"}
      />
    </div>
  );
};

export default ProjectTasks;
