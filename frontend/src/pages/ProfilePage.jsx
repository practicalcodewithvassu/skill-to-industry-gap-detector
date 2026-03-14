/**
 * Student Profile Page
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SkillInputForm from '../components/SkillInputForm';
import Achievements from '../components/Achievements';
import ShareableProfile from '../components/ShareableProfile';
import { studentAPI } from '../services/api';
import { Save, Upload, ArrowRight } from 'lucide-react';

const ProfilePage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: localStorage.getItem('studentEmail') || '',
    degree: 'Bachelor of Technology',
    currentYear: '3rd',
    skills: [],
    coursesCompleted: [],
    projects: [],
    interests: [],
  });
  const [proficiency, setProficiency] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [resumeFile, setResumeFile] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    fetchProfile();
  }, [formData.email]);

  const fetchProfile = async () => {
    try {
      if (formData.email) {
        const response = await studentAPI.getProfile(formData.email);
        if (response.data.success && response.data.data) {
          const student = response.data.data;
          setFormData({
            name: student.name || '',
            email: student.email,
            degree: student.degree || 'Bachelor of Technology',
            currentYear: student.currentYear || '3rd',
            skills: student.skills || [],
            coursesCompleted: student.coursesCompleted || [],
            projects: student.projects || [],
            interests: student.interests || [],
          });
          setProficiency(Object.fromEntries(student.proficiency || []));
        }
      }
    } catch (error) {
      console.log('Profile not found, starting fresh');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSkillsChange = (skills, proficiencyMap) => {
    setFormData(prev => ({
      ...prev,
      skills,
    }));
    setProficiency(proficiencyMap);
  };

  const handleSaveProfile = async () => {
    setLoading(true);
    setMessage('');

    try {
      const profilePayload = {
        ...formData,
      };

      const response = await studentAPI.createProfile(profilePayload);

      if (response.data.success) {
        setSuccessMessage('✅ Profile saved successfully!');
        setTimeout(() => {
          navigate('/analysis');
        }, 1500);
      }
    } catch (error) {
      setMessage(`❌ Error: ${error.response?.data?.message || error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setResumeFile(file);
    setLoading(true);
    setMessage('');

    try {
      const response = await studentAPI.uploadResume(formData.email, file);

      if (response.data.success) {
        setFormData(prev => ({
          ...prev,
          skills: [...new Set([...prev.skills, ...response.data.extractedSkills])],
        }));
        setMessage(`✅ Resume parsed! Found ${response.data.extractedSkills.length} skills`);
      }
    } catch (error) {
      setMessage(`❌ Error uploading resume: ${error.response?.data?.message || error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white py-8">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Your Profile</h1>
          <p>Let us know about your skills, education, and interests</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
              {/* Name & Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    disabled
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 focus:outline-none"
                  />
                </div>
              </div>

              {/* Education */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Degree</label>
                  <select
                    name="degree"
                    value={formData.degree}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option>Bachelor of Technology</option>
                    <option>Master of Technology</option>
                    <option>Bachelor of Science</option>
                    <option>Master of Science</option>
                    <option>Diploma</option>
                    <option>Self-taught</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Current Year</label>
                  <select
                    name="currentYear"
                    value={formData.currentYear}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="1st">1st Year</option>
                    <option value="2nd">2nd Year</option>
                    <option value="3rd">3rd Year</option>
                    <option value="4th">4th Year</option>
                    <option value="Graduated">Graduated</option>
                  </select>
                </div>
              </div>

              {/* Career Interests */}
              <div>
                <label className="block text-sm font-semibold mb-2">Career Interests</label>
                <textarea
                  placeholder="e.g., Web Development, Data Science, AI/ML, DevOps"
                  value={formData.interests.join(', ')}
                  onChange={(e) =>
                    setFormData(prev => ({
                      ...prev,
                      interests: e.target.value.split(',').map(i => i.trim()).filter(i => i),
                    }))
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="3"
                />
              </div>

              {/* Messages */}
              {message && <div className={`p-3 rounded text-sm ${message.includes('❌') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>{message}</div>}
              {successMessage && <div className="p-3 rounded text-sm bg-green-100 text-green-700">{successMessage}</div>}

              {/* Save Button */}
              <button
                onClick={handleSaveProfile}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition disabled:opacity-50"
              >
                <Save size={20} /> {loading ? 'Saving...' : 'Save Profile'}
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Resume Upload */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-bold mb-4">📄 Upload Resume (Optional)</h3>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-blue-500 transition">
                <label className="cursor-pointer">
                  <input
                    type="file"
                    accept=".pdf,.txt"
                    onChange={handleResumeUpload}
                    className="hidden"
                  />
                  <Upload className="mx-auto mb-2 w-8 h-8 text-gray-400" />
                  <p className="font-semibold text-gray-700">Drop resume here</p>
                  <p className="text-sm text-gray-500">PDF or TXT format</p>
                  {resumeFile && <p className="text-sm text-green-600 mt-2">✅ {resumeFile.name}</p>}
                </label>
              </div>
            </div>

            {/* Quick Tips */}
            <div className="bg-blue-50 rounded-lg border border-blue-200 p-6">
              <h4 className="font-bold text-blue-900 mb-3">💡 Quick Tips</h4>
              <ul className="space-y-2 text-sm text-blue-800">
                <li>✓ Add as many skills as you have</li>
                <li>✓ Upload your resume for auto-detection</li>
                <li>✓ Be honest about your proficiency</li>
                <li>✓ Next: compare yourself with roles</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Next Step Button */}
        {formData.name && (
          <div className="mt-8 flex gap-4 justify-center">
            <button
              onClick={() => navigate('/analysis')}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg flex items-center gap-2 transition"
            >
              Next: Analyze Gaps <ArrowRight size={20} />
            </button>
          </div>
        )}
      </div>

      {/* Skills Form Section */}
      <div className="max-w-4xl mx-auto px-4 pb-12">
        <SkillInputForm
          initialSkills={formData.skills}
          onSkillsChange={handleSkillsChange}
          showProficiency={true}
        />
      </div>

      {/* Achievements Section */}
      <div className="max-w-4xl mx-auto px-4 pb-12">
        <Achievements />
      </div>

      {/* Shareable Profile Section */}
      <div className="max-w-4xl mx-auto px-4 pb-12">
        <ShareableProfile
          userEmail={formData.email}
          userName={formData.name}
          skills={formData.skills}
        />
      </div>
    </div>
  );
};

export default ProfilePage;
