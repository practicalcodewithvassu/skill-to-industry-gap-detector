/**
 * Analysis Dashboard Page
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { roleAPI, analysisAPI, studentAPI } from '../services/api';
import SkillReadinessChart from '../charts/SkillReadinessChart';
import RoleComparisonChart from '../charts/RoleComparisonChart';
import ReadinessScoreCard from '../components/ReadinessScoreCard';
import ExportReport from '../components/ExportReport';
import { Zap, TrendingUp, ArrowRight, User, LogIn } from 'lucide-react';

const AnalysisPage = () => {
  const navigate = useNavigate();
  const studentEmail = localStorage.getItem('studentEmail');
  
  const [roles, setRoles] = useState([]);
  const [selectedRole, setSelectedRole] = useState('');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [trendingSkills, setTrendingSkills] = useState([]);
  const [showLogin, setShowLogin] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [studentProfile, setStudentProfile] = useState(null);
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    if (studentEmail) {
      fetchRoles();
      fetchTrendingSkills();
      fetchStudentProfile();
    }
  }, [studentEmail]);

  const fetchRoles = async () => {
    try {
      const response = await roleAPI.getAllRoles();
      if (response.data.success) {
        setRoles(response.data.data);
        if (response.data.data.length > 0) {
          setSelectedRole(response.data.data[0].roleName);
        }
      }
    } catch (error) {
      console.error('Error fetching roles:', error);
    }
  };

  const fetchTrendingSkills = async () => {
    try {
      const response = await roleAPI.getTrendingSkills();
      if (response.data.success) {
        setTrendingSkills(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching trending skills:', error);
    }
  };

  const fetchStudentProfile = async () => {
    try {
      const response = await studentAPI.getProfile(studentEmail);
      if (response.data.success) {
        setStudentProfile(response.data.data);
      }
    } catch (error) {
      console.log('Profile not found');
    }
  };

  const handleLogin = async () => {
    if (loginEmail.trim()) {
      try {
        const response = await studentAPI.getProfile(loginEmail);
        if (response.data.success) {
          setStudentProfile(response.data.data);
          setShowProfile(true);
          setShowLogin(false);
        } else {
          setMessage('Profile not found. Please register first.');
        }
      } catch (error) {
        setMessage('Profile not found. Please register first.');
      }
    } else {
      setMessage('Please enter email');
    }
  };

  const handleAnalyze = async () => {
    setLoading(true);
    setMessage('');
    setAnalysisResult(null);

    try {
      const response = await analysisAPI.analyzeSkillGaps(studentEmail, selectedRole);

      if (response.data.success) {
        setAnalysisResult(response.data.data);
        setMessage('✅ Analysis completed! View your results below.');
      }
    } catch (error) {
      setMessage(`❌ Error: ${error.response?.data?.message || error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateRoadmap = async () => {
    if (!selectedRole) {
      setMessage('❌ Please select a role first');
      return;
    }

    setLoading(true);

    try {
      await analysisAPI.generateRoadmap(studentEmail, selectedRole);
      navigate('/roadmap', { state: { roleName: selectedRole } });
    } catch (error) {
      setMessage(`❌ Error: ${error.response?.data?.message || error.message}`);
    } finally {
      setLoading(false);
    }
  };

  if (!studentEmail) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-md p-8 max-w-md w-full">
          <h2 className="text-2xl font-bold mb-6 text-center">Access Your Profile</h2>
          
          {!showLogin ? (
            <div className="space-y-4">
              <button
                onClick={() => navigate('/profile')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2"
              >
                <User size={20} /> Register New Profile
              </button>
              <button
                onClick={() => setShowLogin(true)}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2"
              >
                <LogIn size={20} /> Login to Existing Profile
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleLogin}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg"
              >
                Login
              </button>
              <button
                onClick={() => setShowLogin(false)}
                className="w-full text-gray-600 hover:text-gray-800"
              >
                Back
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (showProfile && studentProfile) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-3xl font-bold mb-6">Student Profile</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Basic Information</h3>
                <p><strong>Name:</strong> {studentProfile.name}</p>
                <p><strong>Email:</strong> {studentProfile.email}</p>
                <p><strong>Degree:</strong> {studentProfile.degree}</p>
                <p><strong>Current Year:</strong> {studentProfile.currentYear}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {studentProfile.skills && studentProfile.skills.map((skill, idx) => (
                    <span key={idx} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-6">
              <button
                onClick={() => {
                  localStorage.setItem('studentEmail', studentProfile.email);
                  setShowProfile(false);
                  fetchRoles();
                  fetchTrendingSkills();
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
              >
                Proceed to Analysis
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-8">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Skill Gap Analysis</h1>
          <p>Compare your skills with industry roles and find your readiness</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Role Selection */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold mb-6">Select a Role to Compare</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {roles.map(role => (
              <button
                key={role._id}
                onClick={() => setSelectedRole(role.roleName)}
                className={`p-4 rounded-lg border-2 transition text-left ${
                  selectedRole === role.roleName
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-400'
                }`}
              >
                <p className="font-bold text-gray-800">{role.roleName}</p>
                <p className="text-sm text-gray-600 mt-1">
                  {role.requiredSkills.length} required skills
                </p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {role.requiredSkills.slice(0, 3).map((skill, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded"
                    >
                      {skill}
                    </span>
                  ))}
                  {role.requiredSkills.length > 3 && (
                    <span className="text-xs text-gray-500">+{role.requiredSkills.length - 3}</span>
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Analyze Button */}
          <div className="flex gap-4">
            <button
              onClick={handleAnalyze}
              disabled={loading || !selectedRole}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg flex items-center gap-2 transition disabled:opacity-50"
            >
              <Zap size={20} /> {loading ? 'Analyzing...' : 'Analyze My Skills'}
            </button>
          </div>

          {message && (
            <div
              className={`mt-4 p-3 rounded text-sm ${
                message.includes('❌')
                  ? 'bg-red-100 text-red-700'
                  : 'bg-green-100 text-green-700'
              }`}
            >
              {message}
            </div>
          )}
        </div>

        {/* Analysis Results */}
        {analysisResult && (
          <div className="space-y-8">
            {/* Readiness Score Card */}
            <ReadinessScoreCard
              score={analysisResult.readinessScore}
              timeToReady={analysisResult.estimatedTimeToReady}
              recommendations={analysisResult.recommendations}
              roleTarget={selectedRole}
            />

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Pie Chart */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold mb-4">Skill Breakdown</h3>
                <SkillReadinessChart data={analysisResult} />
              </div>

              {/* Skills Lists */}
              <div className="space-y-6">
                {/* Matched Skills */}
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-lg font-bold mb-4 text-green-600">✅ Matched Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {analysisResult.matchedSkills && analysisResult.matchedSkills.length > 0 ? (
                      analysisResult.matchedSkills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))
                    ) : (
                      <p className="text-gray-500">No matched skills yet</p>
                    )}
                  </div>
                </div>

                {/* Missing Skills */}
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-lg font-bold mb-4 text-red-600">⚠️ Missing Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {analysisResult.missingSkills && analysisResult.missingSkills.length > 0 ? (
                      analysisResult.missingSkills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))
                    ) : (
                      <p className="text-gray-500">All skills matched!</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Strength and Weak Areas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold mb-4 text-green-600">💪 Strength Areas</h3>
                <ul className="space-y-2">
                  {analysisResult.strengthAreas && analysisResult.strengthAreas.length > 0 ? (
                    analysisResult.strengthAreas.map((area, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-700">
                        <span className="text-green-600">✓</span> {area}
                      </li>
                    ))
                  ) : (
                    <p className="text-gray-500">No strength areas identified yet</p>
                  )}
                </ul>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold mb-4 text-orange-600">📈 Areas to Improve</h3>
                <ul className="space-y-2">
                  {analysisResult.weakAreas && analysisResult.weakAreas.length > 0 ? (
                    analysisResult.weakAreas.map((area, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-700">
                        <span className="text-orange-600">→</span> {area}
                      </li>
                    ))
                  ) : (
                    <p className="text-gray-500">No weak areas identified</p>
                  )}
                </ul>
              </div>
            </div>

            {/* Generate Roadmap Button */}
            <div className="text-center">
              <button
                onClick={handleGenerateRoadmap}
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg flex items-center gap-2 transition disabled:opacity-50 mx-auto"
              >
                <TrendingUp size={20} /> Generate Learning Roadmap
              </button>
            </div>
          </div>
        )}

        {/* Trending Skills Section */}
        {trendingSkills.length > 0 && (
          <div className="mt-12 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-6">📊 Trending Industry Skills</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {trendingSkills.slice(0, 8).map((skill, idx) => (
                <div key={idx} className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
                  <p className="font-bold text-gray-800">{idx + 1}. {skill.skill}</p>
                  <div className="flex gap-2 mt-2 text-sm">
                    <span className="text-gray-600">⭐ {skill.frequency} roles</span>
                    <span className="text-green-600">📈 {skill.demand} openings</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Export Report */}
        {analysisResult && studentProfile && (
          <div className="mt-8">
            <ExportReport
              userData={studentProfile}
              analysisData={analysisResult}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalysisPage;
