import React, { useState } from "react";
import TaskForm from "./TaskForm.jsx";

export default function AddTask() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="mb-4">
      {showForm ? (
        <TaskForm onClose={() => setShowForm(false)} />
      ) : (
        <button
          onClick={() => setShowForm(true)}
          className="px-3 py-1 bg-blue-500 text-white rounded"
        >
          + Add Task
        </button>
      )}
    </div>
  );
}

