// src/components/TaskTracker/TaskItem.jsx
import React from 'react';

function TaskItem({ task }) {
  return (
    <div className={`card shadow-md p-4 ${task.completed ? 'bg-green-100' : 'bg-base-100'}`}>
      <div className="flex justify-between items-center">
        <div>
          <h2 className="font-semibold text-lg">{task.title}</h2>
          <p className="text-sm text-gray-500">{task.category}</p>
        </div>
        <input type="checkbox" className="checkbox checkbox-primary" checked={task.completed} readOnly />
      </div>
    </div>
  );
}

export default TaskItem;

