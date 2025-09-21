// src/components/Dashboard/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import WeatherWidget from '../Widgets/Weather.jsx';
import ChoreAssignments from '../Chores/ChoreAssignments.jsx';
import { crud } from "../../utils/api"; // adjust path as needed


function Dashboard() {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch profiles from /auth/users/ on mount
  useEffect(() => {

    setLoading(false);
  }, []);


  if (loading) return <p>Loading dashboard...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-4">Weather</h1>
        {/* Weather Widget */}
        <WeatherWidget />

      </div>
      <div>
        <h1 className="text-2xl font-bold mb-4">Chore Assignments</h1>
        {/* Chore Assignments */}
        <ChoreAssignments />
      </div>

    </div>
  );
}

export default Dashboard;