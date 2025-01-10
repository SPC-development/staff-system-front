import Attendance from "@/components/pages/attendanceReportPage";

export const PATHS = {
  HOME: {
    ROOT: "/",
    NOTIFICATIONS: "/notifications",
  },
  ATTENDANCE: {
    DETAILS:"/attendence/[id]"
  },
  MEETINGS: "/meetings",
  NOTIFICATIONS: "/notifications",
  PROJECTS: {
    ROOT: "/projects",
    CREATE: "/projects/create",
    DETAILS: "/projects/[id]",
  },
  RATINGS: "/ratings",
  SETTINGS: "/settings",
  SUPPORT: "/support",
  LOGIN: "/login",
  SIGNUP: "/signup",
  RESET_PASS: "/reset-password",
  FORGET_PASS: "/forget-password",
};
