import React from "react";
import FigmaImage from "@/public/images/dashboard/figma.png";
import GitImage from "@/public/images/dashboard/git.png";
import GithubImage from "@/public/images/dashboard/github.png";
import WorkIntegrationsItem from "./WorkIntegrationsItem";
import Card from "@/components/ui/display/Card";
import { H3 } from "@/components/ui/typography/Heading";
const WorkIntegrations = () => {
  return (
    <Card variant="dark" className="h-full">
        <H3 className="text-white-default mt-1 mb-5">work integrations</H3>
        <div className="w-full grid grid-cols-2 gap-3 justify-items-center">
          <WorkIntegrationsItem title={"Figma"} image={FigmaImage}  />
          <WorkIntegrationsItem title={"Git"} image={GitImage}  />
          <WorkIntegrationsItem title={"Github"} image={GithubImage}  />
        </div>
    </Card>
  );
};

export default WorkIntegrations;