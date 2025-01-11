export type Colors =
  | 'primary'
  | 'white'
  | 'secondary'
  | 'dark'
  | 'red'
  | 'blue'
  | 'purple'
  | 'orange'
  | 'beige'
  | 'yellow';

export type Variants = 'default' | 'dark' | 'light';

export type FontWeight = 'light' | 'normal' | 'medium' | 'semibold' | 'bold';

export type TextSize = 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl';

export type ButtonTypes = 'button' | 'submit' | 'reset';

export type InputTypes = 'text' | 'password' | 'email' | 'number' | 'date';

export type projectStatus = 'completed' | 'in_progress' | 'pending';

export type taskStatus = 'completed' | 'in_progress' | 'pending';

export type borderWidth = 'none' | '1' | '2';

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
