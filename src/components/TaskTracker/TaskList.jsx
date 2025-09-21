import React, { useContext } from "react";
import { GlobalContext } from "../../context/GlobalContext.jsx";
import AddTask from "./AddTask.jsx";

export default function TaskList() {
  const { tasks, dispatch } = useContext(GlobalContext);

  const toggleTask = (id) => {
    dispatch({ type: "TOGGLE_TASK", payload: id });
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-2">Tasks</h2>

      {/* AddTask form/button */}
      <AddTask />

      <ul>
        {tasks?.map((task) => (
          <li key={task.id} className="flex justify-between items-center">
            <span
              onClick={() => toggleTask(task.id)}
              className={`cursor-pointer ${
                task.completed ? "line-through text-gray-500" : ""
              }`}
            >
              {task.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

