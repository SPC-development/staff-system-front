"use client";
import { useParams } from "next/navigation";
import React from "react";

const ProjectDetails = () => {
  const { projectId } = useParams();
  return <div>ProjectProgressPage {projectId}</div>;
};

export default ProjectDetails;
