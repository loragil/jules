import React from 'react';
import { useSettingsStore } from '../lib/stores';

const Settings = () => {
  const {
    monthlyCost,
    timePerSession,
    setMonthlyCost,
    setTimePerSession,
  } = useSettingsStore();

  const handleCostChange = (e) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value)) {
      setMonthlyCost(value);
    }
  };

  const handleTimeChange = (e) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value)) {
      setTimePerSession(value);
    }
  };

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold border-b pb-2 border-gray-200 dark:border-gray-700">
        Settings
      </h1>

      <div className="space-y-4">
        {/* Monthly Cost Setting */}
        <div>
          <label htmlFor="monthlyCost" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Estimated Monthly Cost ($)
          </label>
          <div className="mt-1">
            <input
              type="number"
              id="monthlyCost"
              value={monthlyCost}
              onChange={handleCostChange}
              className="block w-full max-w-xs p-2 border border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <p className="mt-2 text-sm text-gray-500">
            Estimate how much you spend per month. This is used to calculate your savings.
          </p>
        </div>

        {/* Time Per Session Setting */}
        <div>
          <label htmlFor="timePerSession" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Time Per Session (minutes)
          </label>
          <div className="mt-1">
            <input
              type="number"
              id="timePerSession"
              value={timePerSession}
              onChange={handleTimeChange}
              className="block w-full max-w-xs p-2 border border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <p className="mt-2 text-sm text-gray-500">
            Estimate how many minutes a typical session takes. Used to calculate time saved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Settings;
