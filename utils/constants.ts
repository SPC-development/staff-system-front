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


export type Status = "In progress" | "completed" | "pending";

export const statusClasses: Record<Status, string> = {
  "In progress": "bg-blue-light text-blue-dark",
  "completed": "bg-primary-default text-primary-dark",
  "pending": "bg-orange-light text-orange-dark",
};


export const colorClasses = {
  green: {
    bg: "bg-primary-light",
    text: "text-primary-default",
    icon: "text-primary-default",
  },
  orange: {
    bg: "bg-orange-light",
    text: "text-orange-default",
    icon: "text-orange-default",
  },
  blue: {
    bg: "bg-blue-light",
    text: "text-blue-default",
    icon: "text-blue-default",
  },
  red: {
    bg: "bg-red-light",
    text: "text-red-default",
    icon: "text-red-default",
  },
};
