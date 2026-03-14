/**
 * Readiness Score Card Component
 */

import React from 'react';
import { AlertCircle, CheckCircle, TrendingUp } from 'lucide-react';

const ReadinessScoreCard = ({ score, timeToReady, recommendations, roleTarget }) => {
  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-blue-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score) => {
    if (score >= 80) return 'bg-green-50 border-green-200';
    if (score >= 60) return 'bg-blue-50 border-blue-200';
    if (score >= 40) return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
  };

  const getReadinessStatus = (score) => {
    if (score >= 80) return { status: 'Industry Ready', icon: <CheckCircle className="w-6 h-6" /> };
    if (score >= 60) return { status: 'Ready with Minor Gap', icon: <TrendingUp className="w-6 h-6" /> };
    if (score >= 40) return { status: 'Needs Development', icon: <AlertCircle className="w-6 h-6" /> };
    return { status: 'Major Skill Gap', icon: <AlertCircle className="w-6 h-6" /> };
  };

  const statusInfo = getReadinessStatus(score);

  return (
    <div className={`rounded-lg border-2 p-6 ${getScoreBgColor(score)}`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold">Readiness Score for {roleTarget}</h3>
          <p className="text-gray-600 text-sm mt-1">How ready are you for this role?</p>
        </div>
        <div className={`${getScoreColor(score)}`}>{statusInfo.icon}</div>
      </div>

      {/* Score Display */}
      <div className="mb-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="text-5xl font-bold" style={{ color: getScoreColor(score).split('-')[1] }}>
            {score}%
          </div>
          <div>
            <p className={`text-lg font-bold ${getScoreColor(score)}`}>{statusInfo.status}</p>
            <p className="text-gray-600 text-sm">Time to ready: {timeToReady}</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div
            className={`h-full transition-all duration-1000 ${
              score >= 80
                ? 'bg-green-600'
                : score >= 60
                ? 'bg-blue-600'
                : score >= 40
                ? 'bg-yellow-600'
                : 'bg-red-600'
            }`}
            style={{ width: `${score}%` }}
          />
        </div>
      </div>

      {/* Recommendations */}
      {recommendations && recommendations.length > 0 && (
        <div className="bg-white rounded-lg p-4">
          <h4 className="font-semibold mb-3 text-gray-800">Recommendations</h4>
          <ul className="space-y-2">
            {recommendations.map((rec, idx) => (
              <li key={idx} className="flex gap-2 text-sm text-gray-700">
                <span className="text-blue-600 font-bold">•</span>
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ReadinessScoreCard;
