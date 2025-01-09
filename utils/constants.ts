import { Colors } from "./types";

export const notifications = [
  {
    id: 1,
    userName: "John Doe",
    message: "invited you to the project",
    companyName: "SPC Management",
    time: "1h ago",
    image: "/employeesLayout/profile.svg",
    isNew: true,
    isRead: false,
    type: "invite",
  },
  {
    id: 2,
    userName: "mohammed",
    message: "accepted you invitation in the project",
    companyName: "SPC Management",
    time: "3h ago",
    image: "/employeesLayout/profile.svg",
    isNew: false,
    isRead: true,
    type: "accept",
  },

  {
    id: 3,
    userName: "John Doe",
    message: "invited you to the project",
    companyName: "SPC Management",
    time: "14h ago",
    image: "/employeesLayout/profile.svg",
    isNew: false,
    isRead: true,
    type: "invite",
  },
  {
    id: 4,
    userName: "John Doe",
    message: "invited you to the project",
    companyName: "SPC Management",
    time: "20h ago",
    image: "/employeesLayout/profile.svg",
    isNew: false,
    isRead: true,
    type: "invite",
  },
];

export const PATHS = {
  HOME: {
    ROOT: "/",
    NOTIFICATIONS: "/notifications",
  },
  MEETINGS: "/meetings",
  NOTIFICATIONS: "/notifications",
  PROJECTS: {
    ROOT: "/projects",
    CREATE: "/projects/create",
    DETAILS: "/projects/[id]",
  },
  AUTH: {
    LOGIN: "/login",
    SIGNUP: "/signup",
    RESET_PASS: "/reset-password",
    FORGET_PASS: "/forget-password",
    SPLASH: "/splash",
  },
  RATINGS: "/ratings",
  SETTINGS: "/settings",
  SUPPORT: "/support",
}

  export const STATUS_CLASS_MAPPER: {
  COMPETED: Colors;
  UI_DESIGN: Colors;
  PROTOTYPE: Colors;
} = {
  COMPETED: "primary",
  UI_DESIGN: "yellow",
  PROTOTYPE: "red",
}
