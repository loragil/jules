import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import CravingTimer from '../components/CravingTimer';
import CravingLogForm from '../components/CravingLogForm';

const Craving = () => {
  const navigate = useNavigate();
  const [isLogging, setIsLogging] = useState(false);
  const [duration, setDuration] = useState(0);

  const handleStopTimer = (time) => {
    setDuration(time);
    setIsLogging(true);
  };

  const handleSaveLog = async (cravingData) => {
    await api.logCraving(cravingData);
    navigate('/'); // Redirect home after logging
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-6 text-center">
        {isLogging ? 'Log Your Craving' : 'Ride the Wave'}
      </h1>
      {!isLogging ? (
        <CravingTimer onStop={handleStopTimer} />
      ) : (
        <CravingLogForm duration={duration} onSave={handleSaveLog} />
      )}
    </div>
  );
};

export default Craving;
