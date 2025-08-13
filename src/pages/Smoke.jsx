import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';

const Smoke = () => {
  const navigate = useNavigate();
  const [type, setType] = useState('Joint');
  const [notes, setNotes] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.logSmoke({
      date: new Date().toISOString(),
      type,
      quantity: 1, // As per our simplified plan
      notes,
    });
    navigate('/'); // Redirect home after logging
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-6 text-center">Log a Smoke Event</h1>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
        <div>
          <label className="block font-medium">Type</label>
          <select value={type} onChange={(e) => setType(e.target.value)} className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600">
            <option>Joint</option>
            <option>Puffs</option>
          </select>
        </div>
        <div>
          <label className="block font-medium">Notes (Optional)</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
            rows="3"
            placeholder="e.g., Why did this happen?"
          ></textarea>
        </div>
        <button type="submit" className="w-full px-6 py-2 bg-red-500 text-white rounded-md">
          Log & Reset Streak
        </button>
      </form>
    </div>
  );
};

export default Smoke;
