import React, { useEffect } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useSettingsStore } from './lib/stores';

const App = () => {
  const theme = useSettingsStore((state) => state.theme);

  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  const navLinkClass = ({ isActive }) =>
    `px-4 py-2 rounded-md text-sm font-medium ${
      isActive
        ? 'bg-gray-900 text-white'
        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
    }`;

  return (
    <div className="bg-white dark:bg-gray-800 text-black dark:text-white min-h-screen">
      <nav className="bg-gray-800 dark:bg-gray-900 p-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="text-white text-lg font-bold">
            Higher Ground
          </div>
          <div className="flex space-x-4">
            <NavLink to="/" className={navLinkClass}>Home</NavLink>
            <NavLink to="/stats" className={navLinkClass}>Stats</NavLink>
            <NavLink to="/achievements" className={navLinkClass}>Achievements</NavLink>
            <NavLink to="/settings" className={navLinkClass}>Settings</NavLink>
          </div>
        </div>
      </nav>
      <main className="container mx-auto p-4">
        <Outlet />
      </main>
    </div>
  );
};

export default App;
