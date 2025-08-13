import React, { useState } from 'react';

const CravingLogForm = ({ duration, onSave }) => {
  const [intensity, setIntensity] = useState('Medium');
  const [trigger, setTrigger] = useState('');
  const [copingMethod, setCopingMethod] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      date: new Date().toISOString(),
      duration,
      intensity,
      trigger,
      copingMethod,
      notes,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-xl font-bold">Great job! Log the details:</h2>
      <div>
        <label className="block font-medium">Intensity</label>
        <select value={intensity} onChange={(e) => setIntensity(e.target.value)} className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600">
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </div>
      <div>
        <label className="block font-medium">Trigger</label>
        <input type="text" value={trigger} onChange={(e) => setTrigger(e.target.value)} className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600" placeholder="e.g., Stress, Boredom" />
      </div>
      <div>
        <label className="block font-medium">Coping Method</label>
        <input type="text" value={copingMethod} onChange={(e) => setCopingMethod(e.target.value)} className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600" placeholder="e.g., Walk, Music" />
      </div>
      <div>
        <label className="block font-medium">Notes</label>
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600" rows="3"></textarea>
      </div>
      <button type="submit" className="w-full px-6 py-2 bg-blue-500 text-white rounded-md">
        Save Log & Get XP
      </button>
    </form>
  );
};

export default CravingLogForm;
