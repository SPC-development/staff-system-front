'use client';

import React from 'react';
import { TextInput } from '@/components/ui/forms';
import { Label } from '@/components/ui/forms';
import PageHeader from '@/components/ui/navigation/PageHeader';
import { Colors } from '@/utils/types';
import { useTaskForm } from '@/hooks/useTaskForm';

const TaskForm: React.FC = () => {
  const {
    period,
    setPeriod,
    selectedColor,
    setSelectedColor,
    colors,
    tasks,
    taskNumber,
    setTaskNumber,
    taskName,
    setTaskName,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    addTask,
    deleteTask,
    editTask,
  } = useTaskForm();

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addTask();
  };

  return (
    <div className="p-6">
      <PageHeader title="Add Task" addBackButton />
      <form onSubmit={handleSubmit} className="w-full mt-10 flex flex-col items-center">
        <div className="w-[88%] grid grid-cols-2 gap-12">
          <div className="flex flex-row items-center gap-10">
            <label htmlFor="period" className="text-2xl text-primary-dark font-medium">
              Period
            </label>
            <div className="w-full relative flex h-12 px-4 justify-center items-center bg-secondary-light rounded-md">
              <input
                id="period"
                type="number"
                value={period}
                onChange={(e) => setPeriod(parseInt(e.target.value) || 0)}
                className="w-full h-full bg-transparent outline-none"
              />
              <span className="absolute right-10 text-gray-300 text-xl">Weeks</span>
            </div>
          </div>
          <div className="flex flex-row items-center gap-10">
            <label htmlFor="color" className="text-2xl text-primary-dark font-medium">
              Color
            </label>
            <div className="w-full relative flex h-12 px-4 justify-between items-center bg-secondary-light rounded-md">
              <div className="w-[300px] flex items-center text-gray-500 font-medium">
                <div className={`w-5 h-5 rounded-sm ${colors[selectedColor].bg} mr-2`}></div>
                <span>{colors[selectedColor].text}</span>
              </div>
              <select
                id="color"
                className="absolute inset-0 opacity-0 cursor-pointer p-3"
                value={selectedColor}
                onChange={(e) =>
                  setSelectedColor(e.target.value as Extract<Colors, 'purple' | 'blue' | 'green' | 'orange' | 'red'>)
                }
              >
                {Object.entries(colors).map(([key, { text }]) => (
                  <option key={key} value={key}>
                    {text}
                  </option>
                ))}
              </select>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-gray-400"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end w-[88%] mt-10 shadow p-8">
          <div className="w-full grid grid-cols-2 gap-10">
            <div className="flex items-center">
              <Label className="flex w-1/3 text-xl" htmlFor="No-task">
                No. task :
              </Label>
              <TextInput
                id="No-task"
                type="number"
                value={taskNumber}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTaskNumber(e.target.value)}
              />
            </div>
            <div className="flex items-center">
              <Label className="flex w-1/3 text-xl" htmlFor="task-name">
                Task name :
              </Label>
              <TextInput
                id="task-name"
                type="text"
                value={taskName}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTaskName(e.target.value)}
              />
            </div>
            <div className="flex items-center">
              <Label className="flex w-1/3 text-xl" htmlFor="start-date">
                Start date :
              </Label>
              <TextInput
                id="start-date"
                type="date"
                placeholder="DD/MM/YYYY"
                value={startDate}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setStartDate(e.target.value)}
              />
            </div>
            <div className="flex items-center">
              <Label className="flex w-1/3 text-xl" htmlFor="end-date">
                End date :
              </Label>
              <TextInput
                id="end-date"
                type="date"
                placeholder="DD/MM/YYYY"
                value={endDate}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEndDate(e.target.value)}
              />
            </div>
          </div>
          <button
            type="submit"
            className="bg-teal-600 text-xl font-medium text-white-default px-8 py-2 mt-10 rounded-md"
          >
            Add
          </button>
        </div>
      </form>

      {/* Task Table */}
      <div className="w-[88%] mx-auto mt-8">
        <div className="rounded-md overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-12 bg-primary-light p-4 border-b border-gray-200">
            <div className="col-span-2 font-medium text-gray-700">No. Task</div>
            <div className="col-span-4 font-medium text-gray-700">Task Name</div>
            <div className="col-span-3 font-medium text-gray-700">Start Date</div>
            <div className="col-span-3 font-medium text-gray-700">End Date</div>
          </div>

          {/* Table Content */}
          {tasks.map((task) => (
            <div key={task.id} className="grid grid-cols-12 p-4 border-b border-gray-200 items-center">
              <div className="col-span-2 text-gray-600">{task.taskNumber}</div>
              <div className="col-span-4 text-gray-600">{task.taskName}</div>
              <div className="col-span-3 text-gray-600">{task.startDate}</div>
              <div className="col-span-2 text-gray-600">{task.endDate}</div>
              <div className="col-span-1 flex justify-end">
                <button type="button" className="text-orange-default mr-4" onClick={() => editTask(task.id)}>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                  </svg>
                </button>
                <button type="button" className="text-red-default" onClick={() => deleteTask(task.id)}>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TaskForm;
