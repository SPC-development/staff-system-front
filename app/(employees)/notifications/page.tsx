"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import back from "../../../public/back.png";
const page = () => {
  const [selected, setSelected] = useState("All");
  const [notifications, setNotifications] = useState([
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
  ]);
  const filteredNotifications =
    selected === "All"
      ? notifications
      : notifications.filter((notification) => !notification.isRead);
  return (
    <div className="p-6">
      <div className="flex items-center gap-4">
        <Image
          src={back}
          alt=""
          width={32}
          height={32}
          onClick={() => window.history.back()}
          className="cursor-pointer"
        />
        <h1 className="text-2xl font-semibold leading-5">Notification</h1>
      </div>
      <div className="flex gap-4 mt-12 font-medium text-xl leading-8 tracking-wide ">
        <button
          onClick={() => setSelected("All")}
          className={`  ${
            selected === "All"
              ? "text-[#376BB2] border-b-2 border-b-[#376BB2]"
              : " text-[#939393] border-b-2 border-b-[#939393]"
          }`}
        >
          All
        </button>
        <button
          onClick={() => setSelected("Unread")}
          className={` ${
            selected === "Unread"
              ? "text-[#376BB2] border-b-2 border-b-[#376BB2]"
              : " text-[#939393] border-b-2 border-b-[#939393]"
          }`}
        >
          Unread ({notifications.filter((n) => !n.isRead).length})
        </button>
      </div>
      <div className="mt-4">
        <div className="leading-6">Today</div>
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => (
            <div
              className="rounded-lg my-2 w-3/4"
              key={notification.id}
              style={
                notification.isNew
                  ? { backgroundColor: "#EAF6FF" }
                  : { backgroundColor: "#F8F9FA" }
              }
            >
              <div className="flex items-start w-full p-4 gap-2">
                <Image
                  src={"/employeesLayout/profile.svg"}
                  alt=""
                  width={32}
                  height={32}
                />

                <p className="text-xs text-[#6C757D] leading-3">
                  <span className="text-black text-sm font-semibold">
                    {notification.userName}
                  </span>{" "}
                  invited you to the project{" "}
                  <span className="text-black text-sm font-semibold">
                    {notification.companyName}
                  </span>
                </p>
                <span className="text-[9px] text-[#939393] mt-0.5 ml-auto">
                  {notification.time}
                </span>
              </div>
              {notification.type === "invite" && (
                <div className=" mx-2 flex space-x-2 flex-row-reverse pb-2">
                  <button className="text-white bg-[#3588C8]  py-1 px-3 rounded-lg mx-8">
                    Accept
                  </button>
                  <button className="text-[#E4797A] mx-8">Reject</button>
                </div>
              )}
            </div>
          ))
        ) : (
          <p>No notifications to show.</p>
        )}
      </div>
    </div>
  );
};

export default page;
