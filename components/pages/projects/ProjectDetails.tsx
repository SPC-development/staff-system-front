"use client";
import ProjectTasks from "@/components/pages/projects/tasks/projectTasks";
import Tabs from "@/components/organism/Tabs";
import React from "react";
import PageHeader from "@/components/ui/navigation/PageHeader";
import ProjectStatusSpan from "@/components/ui/display/Badge";
import ProgressBar from "@/components/ui/display/ProgressBar";

const ProjectDetails = () => {
  const Detail = () => {
    return (
      <div>
        <header className="flex items-center gap-gap-4">
          <h1 className="text-gray-800 text-3xl font-semibold">Law Website</h1>
          <ProjectStatusSpan newClasses="bg-sky-400 text-xl font-semibold text-white-100">
            In progress
          </ProjectStatusSpan>
        </header>
        <div className="bg-sky-100 border-1 border-solid border-gray-300 py-3 px-4 rounded-lg mt-9 mb-11">
          <p className="text-gray-500 text-lg font-normal">
            note from project manager dolor sit amet consectetur. Rhoncus
            pellentesque mi sed nisi sagittis. Porttitor fames commodo neque
            suspendisse. Quis proin at in congue magna. Quisque sit sed donec
            diam ut nunc tellus. Ornare ornare lacus non eu ligula sit
            suspendisse a. Suspendisse mauris magna auctor volutpat duis lectus
            nullam amet. Morbi quam nulla urna pellentesque.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-8 text-gray-800 text-sm mb-14">
          <div>
            <div className="flex gap-1 text-xl">
              <p className="font-medium">members:</p>
              <p className="text-gray-500">4 members</p>
            </div>
            <div className="flex gap-1 text-xl mt-2">
              <p className="font-medium">Project Manager:</p>
              <p className="text-gray-500">Omar Khaled</p>
            </div>
          </div>
          <div>
            <div className="flex gap-1 text-xl">
              <p className="font-medium">Start Date:</p>
              <p className="text-gray-500">10 May 2024</p>
            </div>
            <div className="flex gap-1 text-xl mt-2">
              <p className="font-medium">End Date:</p>
              <p className="text-gray-500">10 September 2024</p>
            </div>
          </div>
        </div>
        <ProgressBar
          title={"project Progress"}
          titleColor={"text-gray-800"}
          percentageLabelColor={"text-gray-800"}
          percentageLabel={`25%`}
          percentage={"25"}
          progressBgColor={"bg-blue-100"}
          progressColor={"bg-[#006BA6]"}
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
