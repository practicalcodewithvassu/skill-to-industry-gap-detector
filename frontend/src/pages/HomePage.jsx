/**
 * Home Page Component
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, TrendingUp, Target, Award } from 'lucide-react';
import DailySkillTip from '../components/DailySkillTip';

const HomePage = () => {
  const navigate = useNavigate();

  const handleDemoAccess = () => {
    localStorage.setItem('studentEmail', 'demo@example.com');
    navigate('/dashboard');
  };

  const features = [
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Skill Gap Analysis',
      description: 'Compare your skills with 10+ industry roles to find your readiness score',
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Interactive Dashboard',
      description: 'Visualize your strengths and weaknesses with beautiful charts and metrics',
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Learning Roadmap',
      description: 'Get personalized step-by-step learning paths with resources and projects',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Real-time Tracking',
      description: 'Track your progress and update learning step completion in real-time',
    },
  ];

  const roles = [
    'Full Stack Developer',
    'Frontend Developer',
    'Data Scientist',
    'AI/ML Engineer',
    'DevOps Engineer',
    'Cloud Architect',
  ];

  return (
    <div className="bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 min-h-screen text-white">
      {/* Navigation */}
      <nav className="bg-blue-700 bg-opacity-50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <div className="text-2xl font-bold">🎯 Skill Gap Detector</div>
            <div className="text-sm">AI-Powered Career Intelligence Platform</div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/login')}
              className="px-4 py-2 rounded-lg bg-white bg-opacity-20 hover:bg-opacity-30 text-white font-semibold transition"
            >
              Login
            </button>
            <button
              onClick={() => navigate('/register')}
              className="px-4 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white font-semibold transition"
            >
              Register
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Discover Your Path to Success
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Analyze your skills gap, compare yourself with 10+ industry roles, and get a personalized learning roadmap to become industry-ready.
            </p>

            <button
              onClick={handleDemoAccess}
              className="bg-blue-400 hover:bg-blue-300 text-blue-900 px-6 py-3 rounded-lg font-bold transition"
            >
              Try Demo
            </button>
          </div>

          {/* Right Illustration */}
          <div className="space-y-6">
            <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-8 border border-white border-opacity-20">
              <div className="text-6xl mb-4">📊</div>
              <h3 className="text-2xl font-bold mb-4">Real Intelligence</h3>
              <p className="text-blue-100">
                Get instant insights about your readiness level with AI-powered skill gap detection.
              </p>
            </div>
            <DailySkillTip />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-blue-700 bg-opacity-30 py-16 my-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="bg-white bg-opacity-10 backdrop-blur-md p-6 rounded-xl border border-white border-opacity-20 hover:bg-opacity-20 transition"
              >
                <div className="text-blue-300 mb-4">{feature.icon}</div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-blue-100 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Roles */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center mb-12">Compare Yourself With 10+ Roles</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {roles.map((role, idx) => (
            <div
              key={idx}
              className="bg-white bg-opacity-10 backdrop-blur-md p-4 rounded-lg border border-white border-opacity-20 text-center hover:bg-opacity-20 transition"
            >
              <p className="font-semibold text-lg">{role}</p>
              <p className="text-blue-100 text-sm mt-2">🚀 Compare your skills now</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-800 bg-opacity-50 py-8 mt-16">
        <div className="max-w-6xl mx-auto px-4 text-center text-blue-100">
          <p>🎓 Skill-to-Industry Gap Detector | AI-Powered Career Intelligence Platform</p>
          <p className="text-sm mt-2">Build your path to success today!</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
