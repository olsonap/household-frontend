import React, { useState, useContext } from "react";
import { GlobalContext } from "../../context/GlobalContext.jsx";

export default function TaskForm({ onClose }) {
  const [text, setText] = useState("");
  const { dispatch } = useContext(GlobalContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    dispatch({
      type: "ADD_TASK",
      payload: { id: Date.now(), text, completed: false },
    });

    setText("");
    if (onClose) onClose(); // close form if AddTask wrapper wants it
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-2">
      <input
        type="text"
        placeholder="Enter a task"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="border px-2 py-1 rounded w-full"
      />
      <button type="submit" className="px-3 py-1 bg-green-500 text-white rounded">
        Add
      </button>
    </form>
  );
}

