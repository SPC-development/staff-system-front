import React, { useState } from "react";
import TaskDetails from "../../molecules/TasksDetails";
import Card from "./Card";
import { Colors } from "@/utils/types";

const TaskCard = ({
  taskName,
  taskCardColor,
}: Readonly<{
  taskName: string;
  taskCardColor: Colors;
}>) => {
  const [isCompleted, setIsCompleted] = useState(true);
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
    // <div
    //   className={`rounded-xl border-1 border-solid border-${taskCardColor} h-full overflow-hidden`}
    // >
    <Card borderColor={taskCardColor}>
      <div className={`bg-${taskCardColor} text-center py-3 rounded-tr-xl`}>
        <h3 className="text-2xl font-semibold text-white-100">{taskName}</h3>
      </div>
      <div className="bg-white-100 px-3 py-5">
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
    // </div>
  );
};

export default TaskCard;
