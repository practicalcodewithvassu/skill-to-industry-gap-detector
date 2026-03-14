/**
 * Achievements Component
 * Shows user badges and milestones
 */

import React from 'react';
import { Trophy, Star, Award, Target } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      icon: <Trophy className="w-8 h-8 text-yellow-500" />,
      title: "First Analysis",
      description: "Completed your first skill gap analysis",
      earned: true,
      date: "2024-03-10"
    },
    {
      icon: <Star className="w-8 h-8 text-blue-500" />,
      title: "Roadmap Starter",
      description: "Started following a learning roadmap",
      earned: true,
      date: "2024-03-12"
    },
    {
      icon: <Award className="w-8 h-8 text-green-500" />,
      title: "Skill Master",
      description: "Achieved 80% readiness in any role",
      earned: false,
      progress: 65
    },
    {
      icon: <Target className="w-8 h-8 text-purple-500" />,
      title: "Consistent Learner",
      description: "Completed 10 learning steps",
      earned: false,
      progress: 7
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Your Achievements</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {achievements.map((achievement, index) => (
          <div
            key={index}
            className={`p-4 rounded-lg border-2 transition-all ${
              achievement.earned
                ? 'border-green-200 bg-green-50'
                : 'border-gray-200 bg-gray-50'
            }`}
          >
            <div className="flex items-center gap-3 mb-2">
              {achievement.icon}
              <div>
                <h3 className={`font-semibold ${achievement.earned ? 'text-green-800' : 'text-gray-600'}`}>
                  {achievement.title}
                </h3>
                <p className="text-sm text-gray-600">{achievement.description}</p>
              </div>
            </div>
            {achievement.earned ? (
              <div className="text-xs text-green-600 font-medium">
                ✅ Earned on {achievement.date}
              </div>
            ) : (
              <div className="mt-2">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Progress</span>
                  <span>{achievement.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full transition-all"
                    style={{ width: `${achievement.progress}%` }}
                  ></div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-500">
          Keep learning to unlock more achievements! 🎉
        </p>
      </div>
    </div>
  );
};

export default Achievements;