// src/components/UI/Sidebar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Sidebar({ isOpen = false }) {
  const location = useLocation();

  const links = [
    { name: 'Tasks', path: '/tasks' },
    { name: 'Nudges', path: '/nudges' },
    { name: 'Habits', path: '/habits' },
    { name: 'Profiles', path: '/profiles' },
    { name: 'Voice', path: '/voice' },
  ];

  // Remove inline display style, use Tailwind's hidden/block classes instead
  return (
    <div className="drawer">
      <input id="my-drawer" type="checkbox" className="drawer-toggle" checked={isOpen} readOnly />
      <div
        className={`drawer-side bg-base-200 w-64 h-screen p-4 ${isOpen ? '' : 'hidden'}`}
      >
        <label htmlFor="my-drawer" className="drawer-overlay"></label>
        <ul className="menu p-4 w-64 text-base-content">
          {links.map((link) => (
            <li key={link.path} className={location.pathname === link.path ? 'active' : ''}>
              <Link to={link.path}>{link.name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Sidebar;

