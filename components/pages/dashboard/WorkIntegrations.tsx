import React from "react";
import FigmaImage from "@/public/images/figma.png";
import GitImage from "@/public/images/git.png";
import GithubImage from "@/public/images/github.png";
import WorkIntegrationsItem from "./WorkIntegrationsItem";
const WorkIntegrations = () => {
  return (
    // w-1/3
    <div className="w-[40%] h-full rounded-2xl  px-4 py-8 bg-primary-dark">
      <h3 className="text-white-100 mb-5 ">work integrations</h3>

      <div className="grid grid-cols-2 gap-[10px] justify-items-center">
        <WorkIntegrationsItem title={"Figma"} image={FigmaImage}  />
        <WorkIntegrationsItem title={"Git"} image={GitImage}  />
        <WorkIntegrationsItem title={"Github"} image={GithubImage}  />
      </div>
    </div>
  );
};

export default WorkIntegrations;