/**
 * Role Comparison Chart Component
 */

import React from 'react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const RoleComparisonChart = ({ comparisons }) => {
  const chartData = comparisons.map(role => ({
    role: role.roleName,
    readiness: role.readinessScore,
    matched: role.matchedSkills?.length || 0,
    missing: role.missingSkills?.length || 0,
  }));

  return (
    <div className="w-full h-full flex justify-center">
      <ResponsiveContainer width="100%" height={400}>
        <RadarChart data={chartData}>
          <PolarGrid />
          <PolarAngleAxis dataKey="role" />
          <PolarRadiusAxis />
          <Radar
            name="Readiness Score"
            dataKey="readiness"
            stroke="#10b981"
            fill="#10b981"
            fillOpacity={0.6}
          />
          <Radar
            name="Matched Skills"
            dataKey="matched"
            stroke="#3b82f6"
            fill="#3b82f6"
            fillOpacity={0.4}
          />
          <Legend />
          <Tooltip />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RoleComparisonChart;
