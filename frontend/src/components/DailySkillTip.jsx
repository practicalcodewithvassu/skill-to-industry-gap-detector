/**
 * Daily Skill Tip Component
 * Shows a random daily tip for skill development
 */

import React, { useState, useEffect } from 'react';
import { Lightbulb } from 'lucide-react';

const DailySkillTip = () => {
  const [tip, setTip] = useState('');

  const skillTips = [
    "Practice coding for at least 1 hour daily to build muscle memory.",
    "Learn one new programming language every 6 months to stay versatile.",
    "Contribute to open-source projects to gain real-world experience.",
    "Network with professionals on LinkedIn to discover hidden job opportunities.",
    "Master version control (Git) - it's essential for collaboration.",
    "Build personal projects to showcase your skills in portfolios.",
    "Stay updated with tech trends by following industry blogs and newsletters.",
    "Take breaks during long coding sessions to maintain productivity.",
    "Document your code with clear comments for better maintainability.",
    "Participate in hackathons to challenge yourself and learn under pressure.",
    "Learn cloud platforms like AWS or Azure for modern development.",
    "Focus on soft skills like communication alongside technical skills.",
    "Use online platforms like LeetCode for algorithm practice.",
    "Mentor others to solidify your own understanding of concepts.",
    "Set specific, measurable goals for your learning journey."
  ];

  useEffect(() => {
    // Get today's date and use it to select a consistent tip for the day
    const today = new Date();
    const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
    const tipIndex = dayOfYear % skillTips.length;
    setTip(skillTips[tipIndex]);
  }, []);

  return (
    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-6 rounded-xl shadow-lg">
      <div className="flex items-center gap-3 mb-3">
        <Lightbulb className="w-6 h-6" />
        <h3 className="text-lg font-bold">Daily Skill Tip</h3>
      </div>
      <p className="text-sm leading-relaxed">{tip}</p>
      <div className="mt-3 text-xs opacity-80">
        💡 Tip changes daily - come back tomorrow for more inspiration!
      </div>
    </div>
  );
};

export default DailySkillTip;