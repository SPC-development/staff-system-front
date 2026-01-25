import { useState } from 'react';
import { ColorKey } from '@/utils/types';

interface Color {
  text: string;
  bg: string;
}

export interface Task {
  id: number;
  taskNumber: number;
  taskName: string;
  startDate: string;
  endDate: string;
}

/**
 * Custom hook for managing task form state and functionality
 */
export const useTaskForm = () => {
  // State for period selection
  const [period, setPeriod] = useState<number>(6);

  // State for color selection
  const [selectedColor, setSelectedColor] = useState<ColorKey>('purple');

  // Tasks state
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      taskNumber: 1,
      taskName: 'Sketch',
      startDate: '01/05/2024',
      endDate: '20/05/2024',
    },
  ]);

  // Form state
  const [taskNumber, setTaskNumber] = useState<string>('');
  const [taskName, setTaskName] = useState<string>('');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');

  // Available colors
  const colors: Record<string, Color> = {
    purple: {
      text: 'Purple',
      bg: 'bg-purple-500',
    },
    blue: {
      text: 'Blue',
      bg: 'bg-blue-500',
    },
    green: {
      text: 'Green',
      bg: 'bg-green-500',
    },
    orange: {
      text: 'Orange',
      bg: 'bg-orange-500',
    },
    red: {
      text: 'Red',
      bg: 'bg-red-500',
    },
  };

  // Format date from YYYY-MM-DD to DD/MM/YYYY
  const formatDate = (dateString: string): string => {
    if (!dateString) return '';
    const [year, month, day] = dateString.split('-');
    return `${day}/${month}/${year}`;
  };

  // Parse date from DD/MM/YYYY to YYYY-MM-DD
  const parseDate = (dateString: string): string => {
    if (!dateString) return '';
    const [day, month, year] = dateString.split('/');
    return `${year}-${month}-${day}`;
  };

  // Add a new task
  const addTask = () => {
    const newTask: Task = {
      id: tasks.length + 1,
      taskNumber: parseInt(taskNumber) || tasks.length + 1,
      taskName: taskName || 'New Task',
      startDate: formatDate(startDate),
      endDate: formatDate(endDate),
    };

    setTasks([...tasks, newTask]);

    // Reset form fields
    resetForm();
  };

  // Reset form fields
  const resetForm = () => {
    setTaskNumber('');
    setTaskName('');
    setStartDate('');
    setEndDate('');
  };

  // Delete a task
  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Edit a task
  const editTask = (id: number) => {
    const taskToEdit = tasks.find((task) => task.id === id);
    if (taskToEdit) {
      // Set form fields with task data
      setTaskNumber(taskToEdit.taskNumber.toString());
      setTaskName(taskToEdit.taskName);
      // Convert DD/MM/YYYY to YYYY-MM-DD for input fields
      setStartDate(parseDate(taskToEdit.startDate));
      setEndDate(parseDate(taskToEdit.endDate));

      // Remove the task from the list (will be re-added on save)
      setTasks(tasks.filter((task) => task.id !== id));
    }
  };

  return {
    // State
    period,
    setPeriod,
    selectedColor,
    setSelectedColor,
    colors,
    tasks,
    setTasks,
    taskNumber,
    setTaskNumber,
    taskName,
    setTaskName,
    startDate,
    setStartDate,
    endDate,
    setEndDate,

    // Functions
    formatDate,
    parseDate,
    addTask,
    deleteTask,
    editTask,
    resetForm,
  };
};
