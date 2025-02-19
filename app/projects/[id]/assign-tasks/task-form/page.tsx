import React from 'react';
import TaskForm from '@/components/pages/projects/assign-tasks/task-form/TaskForm';

const TaskFormPage = () => {
  return (
    <TaskForm
      params={{
        title: 'UXUI Designer',
      }}
    />
  );
};

export default TaskFormPage;
