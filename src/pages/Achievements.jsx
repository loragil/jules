import React from 'react';
import { useAppStore } from '../lib/stores';
import AchievementCard from '../components/AchievementCard';

const achievementsList = [
  { name: 'First Step', description: 'Resist your first craving.', xpRequired: 20 },
  { name: 'Novice Resister', description: 'Resist 5 cravings.', xpRequired: 100 },
  { name: 'Apprentice', description: 'Reach Level 2.', xpRequired: 1000 },
  { name: 'Streak Starter', description: 'Achieve a 3-day streak.', xpRequired: 0 }, // Example: could be implemented based on streak
  { name: 'Week Long', description: 'Achieve a 7-day streak.', xpRequired: 0 },
  { name: 'Money Saver', description: 'Save $50.', xpRequired: 0 },
];

const Achievements = () => {
  const { xp } = useAppStore();

  const isUnlocked = (achievement) => {
    if (achievement.xpRequired > 0) {
      return xp >= achievement.xpRequired;
    }
    // Placeholder for other types of achievements (e.g., streak-based)
    return false;
  };

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold border-b pb-2 border-gray-200 dark:border-gray-700">
        Achievements
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievementsList.map((ach) => (
          <AchievementCard
            key={ach.name}
            achievement={ach}
            isUnlocked={isUnlocked(ach)}
          />
        ))}
      </div>
    </div>
  );
};

export default Achievements;
