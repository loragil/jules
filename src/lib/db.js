import { Dexie } from 'dexie';

// 1. Database Setup (Dexie)
export const db = new Dexie('higherGroundDB');
db.version(1).stores({
  cravings: '++id, date, intensity, trigger, copingMethod',
  smokeLogs: '++id, date, type, quantity',
  userProgress: '++id, &key, value',
});

// 2. Database Population
export const populateDatabase = async () => {
  const cravingCount = await db.cravings.count();
  if (cravingCount === 0) {
    console.log("Database is empty, populating with dummy data...");

    await db.cravings.bulkAdd([
      { date: new Date(Date.now() - 172800000).toISOString(), intensity: 'Medium', trigger: 'Stress', copingMethod: 'Walk', duration: 300, notes: 'Felt better after a walk.' },
      { date: new Date(Date.now() - 86400000).toISOString(), intensity: 'High', trigger: 'Social', copingMethod: 'Music', duration: 600, notes: 'Listened to a calming playlist.' },
    ]);

    await db.smokeLogs.add({ date: new Date(Date.now() - 86400000).toISOString(), type: 'Joint', quantity: 1 });

    await db.userProgress.bulkPut([
        { key: 'level', value: 1 },
        { key: 'xp', value: 50 },
        { key: 'streak', value: 3 },
    ]);
  }
};
