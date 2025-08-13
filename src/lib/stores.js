import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { db } from './db';

// Store for settings that are persisted to localStorage.
export const useSettingsStore = create(
  persist(
    (set) => ({
      monthlyCost: 40,
      timePerSession: 15,
      theme: 'dark',
      setMonthlyCost: (cost) => set({ monthlyCost: cost }),
      setTimePerSession: (time) => set({ timePerSession: time }),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
    }),
    {
      name: 'higher-ground-settings',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// Store for live application data.
export const useAppStore = create((set, get) => ({
  level: 1,
  xp: 0,
  streak: 0,
  isDBLoaded: false,

  // Actions are now part of the store
  loadInitialData: async () => {
    const [level, xp, streak] = await Promise.all([
      db.userProgress.get({ key: 'level' }),
      db.userProgress.get({ key: 'xp' }),
      db.userProgress.get({ key: 'streak' }),
    ]);
    set({
      level: level?.value || 1,
      xp: xp?.value || 0,
      streak: streak?.value || 0,
      isDBLoaded: true,
    });
  },

  logCraving: async (craving) => {
    await db.cravings.add(craving);
    const newXp = get().xp + 20;
    const newStreak = get().streak + 1;
    set({ xp: newXp, streak: newStreak });
    await db.userProgress.put({ key: 'xp', value: newXp });
    await db.userProgress.put({ key: 'streak', value: newStreak });
  },

  logSmoke: async (smokeEvent) => {
    await db.smokeLogs.add(smokeEvent);
    set({ streak: 0 });
    await db.userProgress.put({ key: 'streak', value: 0 });
  },
}));

// Initializer function to be called from main.jsx
export const initApp = async () => {
  const { loadInitialData } = useAppStore.getState();
  await loadInitialData();
};
