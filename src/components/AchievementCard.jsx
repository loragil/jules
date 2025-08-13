import React from 'react';

const AchievementCard = ({ achievement, isUnlocked }) => {
  return (
    <div className={`p-4 border rounded-lg ${isUnlocked ? 'bg-green-100 dark:bg-green-900 border-green-300' : 'bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600'}`}>
      <h3 className={`font-bold text-lg ${isUnlocked ? 'text-green-800 dark:text-green-200' : ''}`}>
        {achievement.name} {isUnlocked && '✔️'}
      </h3>
      <p className={`text-sm ${isUnlocked ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>
        {achievement.description}
      </p>
      {!isUnlocked && achievement.xpRequired > 0 && (
        <p className="text-xs text-gray-400 mt-1">
          Requires {achievement.xpRequired} XP
        </p>
      )}
    </div>
  );
};

export default AchievementCard;
