// src/components/Profiles/ProfileCard.jsx
import React from 'react';

function ProfileCard({ profile, onSelect }) {
  return (
    <div className="card shadow-md p-4 bg-base-100 flex flex-col items-center text-center">
      <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mb-2">
        {profile.first_name.charAt(0)}
      </div>
      <h2 className="font-semibold text-lg">{profile.first_name} {profile.middle_name} {profile.last_name} ({profile.role})</h2>
      <p className="text-md text-gray-600">{new Date(profile.birthdate).toLocaleDateString()}</p>
      <p className="text-sm text-gray-600">{profile.role} - {profile.age} years old</p>
      <button className="btn btn-sm btn-outline mt-2" onClick={() => onSelect(profile)}>Select</button>
    </div>
  );
}

export default ProfileCard;
