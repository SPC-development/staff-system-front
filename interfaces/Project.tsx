import { projectStatus } from "@/utils/types";

export interface Project {
  id: string;
  deadline: string;
  title: string;
  status: projectStatus;
  startDate: string;
  members: number;
  percentageProgress: number;
}

export default Project;