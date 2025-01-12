"use client";
import ProgressBar from "@/components/ui/display/ProgressBar";
import Badge from "@/components/ui/display/Badge";
import TasksCard from "@/components/ui/display/TaskCard";
import { STATUS_CLASS_MAPPER } from "@/utils/constants";
import React from "react";

const ProjectTasks = () => {
  return (
    <div>
      <header className="flex items-center justify-between gap-2">
        <h1 className="text-blue-dark text-4xl font-semibold">UIUX Design</h1>
        <div className="flex items-center gap-3">
          <Badge className="bg-blue-light text-xl font-normal text-dark">
            1 may 2024
          </Badge>
          <span className="text-blue-default text-3xl font-semibold">-</span>
          <Badge className="bg-blue-light text-xl font-normal text-dark">
            15 may 2024
          </Badge>
        </div>
      </header>
      <div className="flex justify-between mt-14 mb-16">
        <TasksCard
          taskName={"Sketch"}
          taskCardColor={STATUS_CLASS_MAPPER.COMPETED}
        />
        <TasksCard
          taskName={"WireFrame"}
          taskCardColor={STATUS_CLASS_MAPPER.COMPETED}
        />
        <TasksCard
          taskName={"UI Design"}
          taskCardColor={STATUS_CLASS_MAPPER.UI_DESIGN}
        />
        <TasksCard
          taskName={"Prototype"}
          taskCardColor={STATUS_CLASS_MAPPER.PROTOTYPE}
        />
      </div>
      <ProgressBar
        title={"your Progress"}
        percentageLabel={`65%`}
        percentage={"65"}
        progressBgColor={"bg-blue-light"}
        progressColor={"bg-blue-dark"}
      />
    </div>
  );
};

export default ProjectTasks;
