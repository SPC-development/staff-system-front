"use client";
import { useRouter } from "next/navigation";
import React from "react";
import RecentProjects from "./Sections/RecentProjects";
import { PATHS } from "@/constants/paths";
import PageHeader from "@/components/ui/navigation/PageHeader";
import CardMd from "@/components/ui/display/CardMd";

const Projects = () => {
  const router = useRouter();

  return (
    <div>
      <PageHeader
        title="Projects"
        addBackButton={false}
        button={{
          children: "New Project",
          handleClick: () => router.push(PATHS.PROJECTS.CREATE),
        }}
      />
      <div className="my-8 pt-3 pb-3 grid grid-cols-3 gap-12">
        <CardMd
          color="primary"
          variant="light"
          title={"29"}
          description="Current Projects"
        />
        <CardMd
          color="primary"
          variant="light"
          title={"29"}
          description="Completed Projects"
        />
        <CardMd
          color="primary"
          variant="light"
          title={"58"}
          description="All Projects"
        />
      </div>
      <RecentProjects />
    </div>
  );
};

export default Projects;
