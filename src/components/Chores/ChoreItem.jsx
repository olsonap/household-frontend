// src/components/Nudger/NudgeItem.jsx
import React from 'react';

function ChoreItem({ chore }) {
  return (
    <div className={`card shadow-md p-4 ${chore.completed ? 'bg-green-100' : 'bg-base-100'}`}>
      <div className="flex justify-between items-center">
        <h2 className="font-semibold text-lg">{chore.name}</h2>
        <div className={"flex gap-2"}>
          <button type="button" className="btn btn-primary">Edit</button>
          <button type="button" className="btn btn-secondary">Delete</button>
        </div>
      </div>
    </div>
  );
}

export default ChoreItem;

