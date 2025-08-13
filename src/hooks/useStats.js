import { useState, useEffect } from 'react';
import { api } from '../lib/api';

export const useStats = (timeRange) => {
  const [chartData, setChartData] = useState([]);
  const [summary, setSummary] = useState({ mostCommonTrigger: 'N/A', bestCopingMethod: 'N/A' });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      setIsLoading(true);
      const endDate = new Date();
      const startDate = new Date();

      if (timeRange === '7d') {
        startDate.setDate(endDate.getDate() - 7);
      } else if (timeRange === '30d') {
        startDate.setDate(endDate.getDate() - 30);
      } else { // 'Today'
        startDate.setHours(0, 0, 0, 0);
      }

      const cravings = await api.getCravingsInRange(startDate, endDate);

      const cravingsByDay = cravings.reduce((acc, craving) => {
        const date = new Date(craving.date).toLocaleDateString();
        acc[date] = (acc[date] || 0) + 1;
        return acc;
      }, {});

      const formattedChartData = Object.keys(cravingsByDay).map(date => ({
        date,
        cravings: cravingsByDay[date],
      }));

      setChartData(formattedChartData);

      const summaryStats = await api.getStatsSummary();
      setSummary(summaryStats);
      setIsLoading(false);
    };

    loadStats();
  }, [timeRange]);

  return { chartData, summary, isLoading };
};
