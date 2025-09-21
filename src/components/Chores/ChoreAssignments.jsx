// src/components/Chores/ChoreList.jsx
import React, { useState, useEffect } from 'react';
import ChoreAssignment from './ChoreAssignment.jsx';
import { crud } from "../../utils/api.js";

function ChoreAssignments() {
  const [chores, setChores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch chores from /api/chores on mount
  useEffect(() => {
    const fetchChores = async () => {
      try {
        const response = await crud.get("chores");
        setChores(response);
      } catch (err) {
        console.error("Failed to fetch chores", err);
        setError("Unable to load chores.");
      } finally {
        setLoading(false);
      }
    };

    fetchChores();
  }, []);

  return (
    <>
      {loading ? (
        <p>Loading chores...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {chores.map((chore) => (
            <ChoreAssignment key={chore.id} chore={chore} />
          ))}
        </div>
      )}
    </>
  );
}

export default ChoreAssignments;

