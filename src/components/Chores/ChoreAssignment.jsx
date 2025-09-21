// src/components/Nudger/NudgeItem.jsx
import React from 'react';
import DaysOfWeek from '../Widgets/DaysOfWeek.jsx';

function ChoreAssignment({ chore }) {

  return (
    <div className={`card shadow-md gap-2 p-4 ${chore.completed ? 'bg-green-100' : 'bg-base-100'}`}>
      <h2 className="font-semibold text-lg">{chore.name}</h2>
      <div>
        <h3>{chore.next_assigned}</h3>
        {chore.last_completed_by && chore.last_completed ? (
          <p className="text-sm text-gray-500">
            Last completed by {chore.last_completed_by} on {new Date(chore.last_completed).toLocaleDateString()} at {new Date(chore.last_completed).toLocaleTimeString()}
          </p>
        ) : null}
      </div>
      <DaysOfWeek days={chore.days_of_week} />
      {chore.assignments.length > 1 && (
        <p className="text-sm text-gray-500">Shared: {Object.values(chore.assignments).map(a => a.belongs_to).join(", ")}</p>
      )}
    </div>
  );
}

export default ChoreAssignment;

