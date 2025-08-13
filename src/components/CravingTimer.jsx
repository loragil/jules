import React, { useState, useEffect, useMemo } from 'react';

const motivationalQuotes = [
  "This feeling is temporary. Your strength is permanent.",
  "You've got this. Ride the wave.",
  "Your future self will thank you for this.",
  "Feel the craving, then let it go. You are in control.",
  "This is a moment of growth. Embrace it.",
];

const CravingTimer = ({ onStop }) => {
  const [time, setTime] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const quote = useMemo(() => motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)], []);

  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    } else if (!isActive && time !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, time]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="text-center space-y-6">
      <p className="text-lg italic text-gray-600 dark:text-gray-400">"{quote}"</p>
      <div className="text-6xl font-bold font-mono">{formatTime(time)}</div>
      <div className="flex justify-center space-x-4">
        <button onClick={() => setIsActive(!isActive)} className="px-6 py-2 bg-blue-500 text-white rounded-md">
          {isActive ? 'Pause' : 'Start'}
        </button>
        <button onClick={() => onStop(time)} className="px-6 py-2 bg-green-500 text-white rounded-md">
          I Made It!
        </button>
      </div>
    </div>
  );
};

export default CravingTimer;
