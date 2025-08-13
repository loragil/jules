import { useAppStore } from './stores';
import { db } from './db';

/**
 * A simple API layer to interact with the stores and database.
 * This provides a clean interface for the UI components.
 */

export const api = {
  // Commands (actions that modify state)
  logCraving: (craving) => useAppStore.getState().logCraving(craving),
  logSmoke: (smokeEvent) => useAppStore.getState().logSmoke(smokeEvent),

  // Queries (functions that retrieve data)
  getCravingsInRange: async (startDate, endDate) => {
    return await db.cravings
      .where('date')
      .between(startDate.toISOString(), endDate.toISOString())
      .toArray();
  },

  getStatsSummary: async () => {
    const allCravings = await db.cravings.toArray();

    if (allCravings.length === 0) {
        return { mostCommonTrigger: 'N/A', bestCopingMethod: 'N/A' };
    }

    const countItems = (items) => items.reduce((acc, item) => {
        if(item) {
            acc[item] = (acc[item] || 0) + 1;
        }
        return acc;
    }, {});

    const findMostCommon = (counts) => Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);

    const triggerCounts = countItems(allCravings.map(c => c.trigger));
    const copingCounts = countItems(allCravings.map(c => c.copingMethod));

    return {
      mostCommonTrigger: Object.keys(triggerCounts).length > 0 ? findMostCommon(triggerCounts) : 'N/A',
      bestCopingMethod: Object.keys(copingCounts).length > 0 ? findMostCommon(copingCounts) : 'N/A',
    };
  },
};
