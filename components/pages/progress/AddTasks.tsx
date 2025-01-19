"use client";

import React from "react";
import PageHeader from "@/components/ui/navigation/PageHeader";
import EmpTasks from "./EmpTask";

const AddTasks = () => {
  return (
    <div>
      <PageHeader title={"Assign Tasks"} addBackButton={true} />
      <EmpTasks></EmpTasks>
      <EmpTasks></EmpTasks>
      <EmpTasks></EmpTasks>
    </div>
  );
};

export default AddTasks;
