import React, { useState, useEffect } from 'react';
import { useAppStore, useSettingsStore, getCravingsInRange, getStatsSummary } from '../store';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Stats = () => {
  const [timeRange, setTimeRange] = useState('7d');
  const [chartData, setChartData] = useState([]);
  const [summary, setSummary] = useState({ mostCommonTrigger: 'N/A', bestCopingMethod: 'N/A' });

  const { streak } = useAppStore();
  const { monthlyCost, timePerSession } = useSettingsStore();

  useEffect(() => {
    const loadStats = async () => {
      const endDate = new Date();
      const startDate = new Date();

      if (timeRange === '7d') {
        startDate.setDate(endDate.getDate() - 7);
      } else if (timeRange === '30d') {
        startDate.setDate(endDate.getDate() - 30);
      } else { // 'Today'
        startDate.setHours(0, 0, 0, 0);
      }

      const cravings = await getCravingsInRange(startDate, endDate);

      // Process data for the chart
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

      const summaryStats = await getStatsSummary();
      setSummary(summaryStats);
    };

    loadStats();
  }, [timeRange]);

  const moneySaved = ((monthlyCost / 30) * streak).toFixed(2);
  const timeSaved = timePerSession * streak;

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold border-b pb-2 border-gray-200 dark:border-gray-700">Statistics</h1>

      {/* Time Range Tabs */}
      <div className="flex space-x-2">
        <button onClick={() => setTimeRange('Today')} className={`px-4 py-1 rounded-md ${timeRange === 'Today' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>Today</button>
        <button onClick={() => setTimeRange('7d')} className={`px-4 py-1 rounded-md ${timeRange === '7d' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>7d</button>
        <button onClick={() => setTimeRange('30d')} className={`px-4 py-1 rounded-md ${timeRange === '30d' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>30d</button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
          <div className="font-bold text-2xl">{streak}</div>
          <div>Day Streak</div>
        </div>
        <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
          <div className="font-bold text-2xl">${moneySaved}</div>
          <div>Money Saved</div>
        </div>
        <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
          <div className="font-bold text-2xl">{timeSaved}</div>
          <div>Minutes Saved</div>
        </div>
      </div>

      {/* Cravings Chart */}
      <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
        <h2 className="text-lg font-bold mb-4">Cravings per Day</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Bar dataKey="cravings" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 gap-4 text-center">
        <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
          <div className="font-bold text-lg">{summary.mostCommonTrigger}</div>
          <div>Most Common Trigger</div>
        </div>
        <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
          <div className="font-bold text-lg">{summary.bestCopingMethod}</div>
          <div>Best Coping Method</div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
