/**
 * Learning Roadmap Page
 */

import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import LearningRoadmap from '../components/LearningRoadmap';
import { analysisAPI } from '../services/api';
import { MapPin, Download } from 'lucide-react';

const RoadmapPage = () => {
  const location = useLocation();
  const studentEmail = localStorage.getItem('studentEmail');
  const roleName = location.state?.roleName || '';
  
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchRoadmap();
  }, [roleName]);

  const fetchRoadmap = async () => {
    if (!roleName) {
      setMessage('❌ No role selected. Please go back to analysis.');
      setLoading(false);
      return;
    }

    try {
      const response = await analysisAPI.getRoadmap(studentEmail, roleName);

      if (response.data.success) {
        setRoadmap(response.data.data);
      }
    } catch (error) {
      setMessage(`❌ ${error.response?.data?.message || 'Failed to load roadmap'}`);
    } finally {
      setLoading(false);
    }
  };

  const handleStepStatusUpdate = async (roadmapId, stepNumber, status) => {
    try {
      const response = await analysisAPI.updateRoadmapStepStatus(
        roadmapId,
        stepNumber,
        status
      );

      if (response.data.success) {
        setRoadmap(response.data.data);
        setMessage('✅ Progress updated!');
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (error) {
      setMessage(`❌ Error updating status: ${error.message}`);
    }
  };

  const handleDownloadRoadmap = () => {
    if (!roadmap) return;

    const roadmapText = `
${roadmap.roleName || roleName} - Learning Roadmap
================================================

Total Duration: ${roadmap.totalDuration}

Steps:
${roadmap.steps
  .map(
    (step, idx) => `
${idx + 1}. ${step.skill.toUpperCase()}
   Duration: ${step.duration}
   Difficulty: ${step.difficulty}
   Status: ${step.status}
   
   Description: ${step.description}
   
   Resources:
   ${step.resources.map(r => `   - ${r.title} (${r.type})`).join('\n')}
   
   Projects:
   ${step.projects.map(p => `   - ${p.title}: ${p.description}`).join('\n')}
`
  )
  .join('\n')}

Good luck with your learning journey! 🚀
    `;

    const element = document.createElement('a');
    const file = new Blob([roadmapText], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${roleName}-roadmap.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin text-4xl mb-4">⚙️</div>
          <p className="text-xl font-semibold text-gray-700">Loading your roadmap...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <MapPin size={32} />
            <h1 className="text-4xl font-bold">Your Learning Roadmap</h1>
          </div>
          <p className="text-green-50">Path to become a {roleName}</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {message && (
          <div
            className={`mb-6 p-4 rounded-lg text-sm ${
              message.includes('❌')
                ? 'bg-red-100 text-red-700'
                : message.includes('✅')
                ? 'bg-green-100 text-green-700'
                : 'bg-blue-100 text-blue-700'
            }`}
          >
            {message}
          </div>
        )}

        {roadmap ? (
          <>
            {/* Download Button */}
            <div className="flex justify-end mb-6">
              <button
                onClick={handleDownloadRoadmap}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition"
              >
                <Download size={18} /> Download Roadmap
              </button>
            </div>

            {/* Roadmap Component */}
            <LearningRoadmap
              roadmap={roadmap}
              onStepStatusUpdate={handleStepStatusUpdate}
            />

            {/* Summary Stats */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-lg shadow p-6 text-center">
                <p className="text-3xl font-bold text-blue-600">{roadmap.steps.length}</p>
                <p className="text-gray-600 mt-2">Learning Steps</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6 text-center">
                <p className="text-3xl font-bold text-green-600">
                  {roadmap.steps.filter(s => s.status === 'Completed').length}
                </p>
                <p className="text-gray-600 mt-2">Completed</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6 text-center">
                <p className="text-3xl font-bold text-yellow-600">
                  {roadmap.steps.filter(s => s.status === 'In Progress').length}
                </p>
                <p className="text-gray-600 mt-2">In Progress</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6 text-center">
                <p className="text-3xl font-bold text-gray-600">{roadmap.totalDuration}</p>
                <p className="text-gray-600 mt-2">Total Duration</p>
              </div>
            </div>

            {/* Motivation Section */}
            <div className="mt-12 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200 p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                🌟 You've got this! Start your journey today
              </h3>
              <p className="text-gray-700 mb-6">
                Follow this roadmap step by step, complete the projects, and practice with real-world problems. You'll be ready for your dream role in no time!
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <button
                  onClick={() => window.scrollTo(0, 0)}
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-2 rounded-lg transition"
                >
                  Start Learning
                </button>
                <button
                  onClick={handleDownloadRoadmap}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2 rounded-lg transition flex items-center gap-2"
                >
                  <Download size={18} /> Save for Later
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-xl text-gray-700">❌ Roadmap not found</p>
            <p className="text-gray-500 mt-2">{message}</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center py-8 mt-16">
        <p>Keep learning, keep growing! 🚀</p>
      </footer>
    </div>
  );
};

export default RoadmapPage;
