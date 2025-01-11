"use client";
import { useRouter } from "next/navigation";
import React from "react";
import RecentProjects from "./Sections/RecentProjects";
import PageHeader from "@/components/ui/navigation/PageHeader";
import CardMd from "@/components/ui/display/CardMd";
import { PATHS } from "@/utils/constants";



const Projects = () => {
  const router = useRouter();
  

  return (
    <div>
      <PageHeader
        title='Projects'
        addBackButton={true}
        button = {{
          children: 'New Project',
          handleClick: () => router.push(PATHS.PROJECTS.CREATE)
        }}
      />
      <div className="my-8 pt-3 pb-3 grid grid-cols-3 gap-12">
        <CardMd variant="dark" title={"10"} description="Current Projects"/>
        <CardMd variant="light" title={"10"} description="Current Projects"/>
        <CardMd variant="dark" title={"10"} description="Current Projects"/>
      </div>
      <RecentProjects />
    </div>
  );
};

export default Projects;
