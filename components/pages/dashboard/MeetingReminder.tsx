import React from "react";
import MeetingDetails from "./MeetingDetails";
import MeetingReminderHeading from "./MeetingReminderHeading";
import { ColorsReminder } from "@/utils/types";
import { meetingsData } from "@/mock/MeetingsData";
import Button from "@mui/material/Button";
// import SendIcon from '@mui/icons-material/Send';
import AddIcon from "@mui/icons-material/Add";

const MeetingReminder: React.FC = () => {
  return (
    <div
      // min-w-[300px]
      // w-[479px]
      className={` w-[70%] min-w-[270px] h-[343px] rounded-2xxl bg-white-100 shadow-2xl flex flex-col items-start justify-evenly`}
    >
      <MeetingReminderHeading />

      {/* <div> */}
      {meetingsData.map(({ meetTitle, meetWtih, reminderColor }, index) => (
        <MeetingDetails
          key={index}
          meetTitle={meetTitle}
          meetWtih={meetWtih}
          reminderColor={reminderColor}
        />
      ))}
      {/* </div> */}

      <Button
        variant="contained"
        startIcon={<AddIcon />}
        sx={{
          width: "90%",
          marginTop: "16px",
          marginInline: "auto",
          color: "white",
          backgroundColor: "primary.main",
          "&:hover": {
            backgroundColor: "primary.dark",
          },
        }}
      >
        Send
      </Button>
    </div>
  );
};

export default MeetingReminder;
