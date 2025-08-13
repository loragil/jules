import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom';
import './index.css';

// Refactored Imports
import { populateDatabase } from './lib/db';
import { initApp, useAppStore } from './lib/stores';
import App from './App';
import Home from './pages/Home';
import Craving from './pages/Craving';
import Smoke from './pages/Smoke';
import Stats from './pages/Stats';
import Achievements from './pages/Achievements';
import Settings from './pages/Settings';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'craving', element: <Craving /> },
      { path: 'smoke', element: <Smoke /> },
      { path: 'stats', element: <Stats /> },
      { path: 'achievements', element: <Achievements /> },
      { path: 'settings', element: <Settings /> },
    ],
  },
]);

const root = createRoot(document.getElementById('root'));

// Initial App Render
root.render(
  <React.StrictMode>
    <div>Loading...</div>
  </React.StrictMode>
);

// Initialize and then render the main app
populateDatabase()
  .then(initApp)
  .then(() => {
    root.render(
      <React.StrictMode>
        <RouterProvider router={router} />
      </React.StrictMode>
    );
  })
  .catch(err => {
    console.error("Failed to initialize app:", err);
    root.render(
      <React.StrictMode>
        <div>Failed to load application. Please try again.</div>
      </React.StrictMode>
    );
  });
