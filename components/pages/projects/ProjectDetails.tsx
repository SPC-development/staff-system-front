"use client";
import ProjectTasks from "@/components/pages/projects/tasks/projectTasks";
import Tabs from "@/components/ui/navigation/Tabs";
import React from "react";
import PageHeader from "@/components/ui/navigation/PageHeader";
import Badge from "@/components/ui/display/Badge";
import ProgressBar from "@/components/ui/display/ProgressBar";

const ProjectDetails = () => {
  const Detail = () => {
    return (
      <div>
        <header className="flex items-center gap-gap-4">
          <h1 className="text-dark text-3xl font-semibold">Law Website</h1>
          <Badge className="bg-blue-default text-xl font-semibold text-white-default">
            In progress
          </Badge>
        </header>
        <div className="bg-blue-light border-1 border-solid border-gray-300 py-3 px-4 rounded-lg mt-9 mb-11">
          <p className="text-secondary-default text-lg font-normal">
            note from project manager dolor sit amet consectetur. Rhoncus
            pellentesque mi sed nisi sagittis. Porttitor fames commodo neque
            suspendisse. Quis proin at in congue magna. Quisque sit sed donec
            diam ut nunc tellus. Ornare ornare lacus non eu ligula sit
            suspendisse a. Suspendisse mauris magna auctor volutpat duis lectus
            nullam amet. Morbi quam nulla urna pellentesque.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-8 text-dark text-sm mb-14">
          <div>
            <div className="flex gap-1 text-xl">
              <p className="font-medium">members:</p>
              <p className="text-secondary-default">4 members</p>
            </div>
            <div className="flex gap-1 text-xl mt-2">
              <p className="font-medium text-dark">Project Manager:</p>
              <p className="text-secondary-default">Omar Khaled</p>
            </div>
          </div>
          <div>
            <div className="flex gap-1 text-xl">
              <p className="font-medium text-dark">Start Date:</p>
              <p className="text-secondary-default">10 May 2024</p>
            </div>
            <div className="flex gap-1 text-xl mt-2">
              <p className="font-medium text-dark">End Date:</p>
              <p className="text-secondary-default">10 September 2024</p>
            </div>
          </div>
        </div>
        <ProgressBar
          title="project Progress"
          titleColor="text-primary-dark"
          percentageLabelColor="text-primary-dark"
          percentageLabel="25%"
          percentage="25"
          progressBgColor="bg-primary-light"
          progressColor="bg-primary-default"
        />
      </div>
    );
  };

  const tabsData = [
    { label: "Project Details", content: <Detail /> },
    { label: "My Tasks", content: <ProjectTasks /> },
  ];

  return (
    <div>
      <PageHeader title={"Project Progress"} addBackButton={true} />
      <Tabs tabs={tabsData} />
    </div>
  );
};

export default ProjectDetails;
