import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore, useSettingsStore } from '../lib/stores';
import ProgressBar from '../components/ProgressBar';
import ThemeToggle from '../components/ThemeToggle';

const Home = () => {
  const navigate = useNavigate();
  const { level, xp, streak, isDBLoaded } = useAppStore();
  const { monthlyCost, timePerSession } = useSettingsStore();

  const getPlantImage = () => {
    if (streak < 1) return '🌱';
    if (streak < 7) return '🌿';
    if (streak < 30) return '🌳';
    return '🌲';
  };

  const moneySaved = ((monthlyCost / 30) * streak).toFixed(2);
  const timeSaved = timePerSession * streak;

  if (!isDBLoaded) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div>Loading application data...</div>
      </div>
    );
  }

  return (
    <div className="relative p-4 space-y-6">
      <ThemeToggle />

      <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
        <div className="flex justify-between items-center mb-2">
          <span className="font-bold">Level {level}</span>
          <span className="text-sm text-gray-600 dark:text-gray-400">{xp} / 1000 XP</span>
        </div>
        <ProgressBar value={xp} max={1000} />
      </div>

      <div className="text-center p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
        <div className="text-6xl">{getPlantImage()}</div>
        <div className="mt-2 font-bold">{streak} Day Streak</div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => navigate('/craving')}
          className="p-4 bg-green-500 text-white rounded-lg font-bold"
        >
          Start Craving
        </button>
        <button
          onClick={() => navigate('/smoke')}
          className="p-4 bg-red-500 text-white rounded-lg font-bold"
        >
          Log Smoke
        </button>
      </div>

      <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
        <h2 className="text-lg font-bold mb-2">Savings</h2>
        <div className="flex justify-around">
          <div className="text-center">
            <div className="font-bold text-xl">${moneySaved}</div>
            <div className="text-sm">Money Saved</div>
          </div>
          <div className="text-center">
            <div className="font-bold text-xl">{timeSaved}</div>
            <div className="text-sm">Minutes Saved</div>
          </div>
        </div>
      </div>

      <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
        <h2 className="text-lg font-bold mb-2">Today's Wins</h2>
        <ul className="list-disc list-inside space-y-1">
          <li>Resisted a morning craving</li>
          <li>Went for a walk instead</li>
          <li>Saved $5</li>
        </ul>
      </div>
    </div>
  );
};

export default Home;
