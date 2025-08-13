import React from 'react';
import { useSettingsStore } from '../lib/stores';

const ThemeToggle = () => {
    const { theme, toggleTheme } = useSettingsStore();
    return (
        <button
            onClick={toggleTheme}
            className="absolute top-4 right-4 px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-md"
        >
            {theme === 'light' ? '🌙' : '☀️'}
        </button>
    );
};

export default ThemeToggle;
