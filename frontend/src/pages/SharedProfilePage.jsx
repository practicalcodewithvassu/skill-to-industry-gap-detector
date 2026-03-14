/**
 * Shared Profile Page
 * Displays a public view of a user's skill profile
 */

import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { User, Mail, Award, TrendingUp } from 'lucide-react';

const SharedProfilePage = () => {
  const { profileId } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, fetch profile data from API using profileId
    // For demo, we'll decode the email and show mock data
    try {
      const email = atob(profileId);
      // Mock profile data
      setProfile({
        name: "Demo User",
        email: email,
        skills: [
          { name: "JavaScript", level: 80 },
          { name: "React", level: 75 },
          { name: "Node.js", level: 70 },
          { name: "Python", level: 65 }
        ],
        achievements: [
          "First Analysis Completed",
          "Roadmap Starter",
          "Skill Master (80%+ readiness)"
        ],
        readinessScore: 78
      });
    } catch (error) {
      setProfile(null);
    }
    setLoading(false);
  }, [profileId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Profile Not Found</h1>
          <p className="text-gray-600">This profile link may be invalid or expired.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{profile.name}</h1>
            <div className="flex items-center justify-center gap-2 text-gray-600">
              <Mail size={16} />
              <span>{profile.email}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Skills Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              Skills & Proficiency
            </h2>
            <div className="space-y-4">
              {profile.skills.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-gray-600">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-yellow-600" />
              Achievements
            </h2>
            <div className="space-y-3">
              {profile.achievements.map((achievement, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                  <div className="w-8 h-8 bg-yellow-200 rounded-full flex items-center justify-center">
                    <Award className="w-4 h-4 text-yellow-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-800">{achievement}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Readiness Score */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6 text-center">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Overall Readiness Score</h2>
          <div className="text-6xl font-bold text-blue-600 mb-2">{profile.readinessScore}%</div>
          <p className="text-gray-600">Ready for tech industry roles!</p>
        </div>

        {/* Call to Action */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-4">
            Interested in building your own skill profile?
          </p>
          <a
            href="/"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition"
          >
            Try Skill Gap Detector
          </a>
        </div>
      </div>
    </div>
  );
};

export default SharedProfilePage;