/**
 * Skill Progress Bar Chart Component
 */

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const SkillProgressChart = ({ analysisData }) => {
  const chartData = [
    {
      category: 'Matched',
      skills: analysisData?.matchedSkills?.length || 0,
    },
    {
      category: 'Missing',
      skills: analysisData?.missingSkills?.length || 0,
    },
    {
      category: 'Partial',
      skills: analysisData?.partialSkills?.length || 0,
    },
  ];

  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="skills" fill="#3b82f6" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SkillProgressChart;
