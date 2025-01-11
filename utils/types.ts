export type Colors =
  | "primary"
  | "white"
  | "secondary"
  | "dark"
  | "red"
  | "blue"
  | "purple"
  | "orange"
  | "beige";
export type Variants = "default" | "dark" | "light";

/* Ratings Types */
export interface ProjectRating {
  id: string;
  title: string;
  role: string;
  name: string;
  tasks: number;
  rating: number;
  isRated: boolean;
}

export interface Task {
  name: string;
  date: string;
  deliverState: "On Time" | "1 Day In Advance";
}

export interface Designer {
  role: string;
  name: string;
  project: string;
}
