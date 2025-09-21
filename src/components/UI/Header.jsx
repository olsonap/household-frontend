// src/components/UI/Header.jsx
import React, { useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { useContext } from "react";
import { GlobalContext } from "../../context/GlobalContext.jsx";

function Header() {
  const { profile } = useContext(GlobalContext);

  return (
    <div className="navbar bg-base-100 shadow-md px-4">
      {/* Left side: Logo / Title */}
      <div className="flex-1">
        <Link to="/" className="text-xl font-bold">
          Pi Family Assistant
        </Link>
      </div>

      {/* Center: Navigation */}
      <div className="flex-none hidden md:flex gap-4">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? "font-semibold text-primary" : "hover:text-primary"
          }
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/tasks"
          className={({ isActive }) =>
            isActive ? "font-semibold text-primary" : "hover:text-primary"
          }
        >
          Tasks
        </NavLink>
        <NavLink
          to="/nudges"
          className={({ isActive }) =>
            isActive ? "font-semibold text-primary" : "hover:text-primary"
          }
        >
          Nudges
        </NavLink>
        <NavLink
          to="/chores"
          className={({ isActive }) =>
            isActive ? "font-semibold text-primary" : "hover:text-primary"
          }
        >
          Chores
        </NavLink>
        <NavLink
          to="/habits"
          className={({ isActive }) =>
            isActive ? "font-semibold text-primary" : "hover:text-primary"
          }
        >
          Habits
        </NavLink>
        <NavLink
          to="/profiles"
          className={({ isActive }) =>
            isActive ? "font-semibold text-primary" : "hover:text-primary"
          }
        >
          Profiles
        </NavLink>
      </div>

      {/* Right side: Profile dropdown */}
      <div className="flex-none">
        <div className="dropdown dropdown-end">
          <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
            <div className="w-10 rounded-full bg-primary text-white flex items-center justify-center">
              {profile && profile.first_name ? profile.first_name.charAt(0) : "U"}
            </div>
          </label>
          <ul
            tabIndex={0}
            className="mt-3 p-2 shadow menu menu-compact dropdown-content bg-base-100 rounded-box w-52"
          >
            <li>
              <Link to="/profiles">Switch Profile</Link>
            </li>
            <li>
              <button>Settings</button>
            </li>
            <li>
              <button>Logout</button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Header;

