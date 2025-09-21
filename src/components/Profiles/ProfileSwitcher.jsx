// src/components/Profiles/ProfileSwitcher.jsx
import React, { useState, useEffect } from 'react';
import ProfileCard from './ProfileCard.jsx';
import { crud } from "../../utils/api"; // adjust path as needed


function ProfileSwitcher() {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch profiles from /auth/users/ on mount
  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const users = await crud.get("profiles");

        setProfiles(users);
      } catch (err) {
        console.error("Failed to fetch profiles", err);
        setError("Unable to load profiles.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfiles();
  }, []);

  const onSelect = (profile) => {
    try {
      crud.put("currentProfile", profile.id);
      alert(`Switched to profile: ${profile.first_name} ${profile.last_name}`);
      window.location.reload(); // Reload to update context and UI
    } catch (error) {
      console.error("Failed to switch profile", error);
      alert("Error switching profile");
    }
  };

  if (loading) return <p>Loading profiles...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div className="space-y-6">
      {/* Profiles List */}
      <div>
        <h1 className="text-2xl font-bold mb-4">Olson Family Profiles</h1>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {profiles.map((profile) => (
            <ProfileCard key={profile.id} profile={profile} onSelect={onSelect} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProfileSwitcher;