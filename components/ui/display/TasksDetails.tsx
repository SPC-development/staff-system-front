// components/TaskDetails.tsx
import React from "react";

interface TaskItem {
  label: string;
  value: string | React.ReactNode;
}

interface TaskDetailsProps {
  items: TaskItem[];
  isCompleted?: boolean;
  attachments?: string[];
  onToggleCompleted?: () => void;
  onAddAttachment?: (newAttachment: string) => void;
}

const TaskDetails: React.FC<TaskDetailsProps> = ({
  items,
  isCompleted,
  attachments,
  onToggleCompleted,
  onAddAttachment,
}) => {
  const handleAddAttachment = () => {
    const newAttachment = prompt("Enter attachment URL or name:") || "";
    if (newAttachment && onAddAttachment) {
      onAddAttachment(newAttachment);
    }
  };

  return (
    <ul className="flex flex-col gap-3">
      {items.map((item, index) => (
        <li key={index} className="w-full flex items-center justify-between">
          <p className="text-secondary-default font-normal text-lg">
            {item.label}
          </p>
          <span className="text-secondary-dark font-medium text-lg">
            {item.value}
          </span>
        </li>
      ))}

      {typeof isCompleted !== "undefined" && onToggleCompleted && (
        <li className="w-full flex items-center justify-between">
          <p className="text-secondary-default font-normal text-lg">
            Completed
          </p>
          <label className="inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="peer hidden"
              checked={isCompleted}
              onChange={onToggleCompleted}
            />
            <div
              className={`relative w-5 h-5 rounded-sm transition-all duration-300 ${
                isCompleted ? `bg-primary-default` : "bg-gray-300"
              }`}
            >
              <div
                className={`absolute w-3 h-3 bg-white-default left-[50%] top-[50%] transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
                  isCompleted ? "scale-100" : "scale-0"
                }`}
              ></div>
            </div>
          </label>
        </li>
      )}

      {attachments && onAddAttachment && (
        <li className="w-full">
          <div className="flex items-center justify-between mb-1.5">
            <p className="text-secondary-default font-normal text-lg">
              Attachment
            </p>
            <button
              className="w-5 h-5 text-2xl text-white-default bg-blue-800 rounded-default flex items-center justify-center"
              onClick={handleAddAttachment}
            >
              <span>+</span>
            </button>
          </div>
          <div>
            {attachments.map((attachment, index) => (
              <div
                key={index}
                className="bg-blue-light text-blue-default text-base font-normal rounded-default p-1 mb-1"
              >
                {attachment}
              </div>
            ))}
          </div>
        </li>
      )}
    </ul>
  );
};

export default TaskDetails;
