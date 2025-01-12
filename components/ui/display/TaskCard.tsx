import React, { useState } from "react";
import TaskDetails from "./TasksDetails";
import Card from "./Card";
import { Colors } from "@/utils/types";

const TaskCard = ({
  taskName,
  taskCardColor,
}: Readonly<{
  taskName: string;
  taskCardColor: Colors;
}>) => {
  const [isCompleted, setIsCompleted] = useState(false);
  const [attachments, setAttachments] = useState<string[]>([]);

  const handleToggleCompleted = () => {
    setIsCompleted((prevState) => !prevState);
  };

  const handleAddAttachment = (newAttachment: string) => {
    setAttachments((prevState) => [...prevState, newAttachment]);
  };

  const taskItems = [
    { label: "Start Date", value: "1 May" },
    { label: "End Date", value: `3 May` },
  ];

  return (
    <Card
      borderColor={isCompleted ? "primary" : taskCardColor}
      color={isCompleted ? "primary" : taskCardColor}
      className="overflow-hidden !p-0 w-[216px] h-full border-1"
    >
      <Card
        color={isCompleted ? "primary" : taskCardColor}
        variant="default"
        className={`text-center py-3 rounded-none rounded-b-none rounded-t-xl`}
      >
        <h3 className="text-2xl font-semibold text-white-default">
          {taskName}
        </h3>
      </Card>
      <div className="bg-white-default px-3 py-5">
        <TaskDetails
          items={taskItems}
          isCompleted={isCompleted}
          attachments={attachments}
          onToggleCompleted={handleToggleCompleted}
          onAddAttachment={handleAddAttachment}
        />
        <div className="mt-3">
          <h4 className="text-rose-400 text-lg font-normal">Notes</h4>
          <div className="bg-amber-100 rounded-default p-2 mt-1">
            <p className="text-base font-medium">
              nice goob ahmed you start with next task
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default TaskCard;
