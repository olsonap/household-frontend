// src/components/Chores/ChoreList.jsx
import React, { useState, useEffect } from 'react';
import ChoreItem from './ChoreItem.jsx';
import ChoreForm from './ChoreForm.jsx';
import { crud } from "../../utils/api.js";

function ChoreList() {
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

  // Add new chore
  const addChore = (chore) => {
    const newChore = { ...chore, id: Date.now() };
    setChores((prev) => [newChore, ...prev]);
  };

  return (
    <div className="space-y-6">
      {/* Chore Form */}
      <ChoreForm onAdd={addChore} />

      {/* Chore List */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {chores.map((chore) => (
          <ChoreItem key={chore.id} chore={chore} />
        ))}
      </div>

    </div>
  );
}

export default ChoreList;

