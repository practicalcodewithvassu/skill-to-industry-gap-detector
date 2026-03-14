/**
 * Skill Input Form Component
 */

import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';

const SkillInputForm = ({ initialSkills = [], onSkillsChange, showProficiency = false }) => {
  const [skills, setSkills] = useState(initialSkills);
  const [newSkill, setNewSkill] = useState('');
  const [proficiency, setProficiency] = useState({});

  const commonSkills = [
    'Python',
    'JavaScript',
    'React',
    'Node.js',
    'MongoDB',
    'SQL',
    'Java',
    'C++',
    'Docker',
    'Kubernetes',
    'Git',
    'AWS',
    'TensorFlow',
    'Machine Learning',
    'TypeScript',
    'Express',
    'HTML',
    'CSS',
    'Vue',
    'Angular',
  ];

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill)) {
      const updatedSkills = [...skills, newSkill];
      setSkills(updatedSkills);
      setNewSkill('');
      onSkillsChange?.(updatedSkills, proficiency);
    }
  };

  const handleRemoveSkill = (skill) => {
    const updatedSkills = skills.filter(s => s !== skill);
    setSkills(updatedSkills);
    const updatedProficiency = { ...proficiency };
    delete updatedProficiency[skill];
    setProficiency(updatedProficiency);
    onSkillsChange?.(updatedSkills, updatedProficiency);
  };

  const handleProficiencyChange = (skill, level) => {
    const updatedProficiency = { ...proficiency, [skill]: level };
    setProficiency(updatedProficiency);
    onSkillsChange?.(skills, updatedProficiency);
  };

  const handleAddSuggestedSkill = (skill) => {
    if (!skills.includes(skill)) {
      const updatedSkills = [...skills, skill];
      setSkills(updatedSkills);
      onSkillsChange?.(updatedSkills, proficiency);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold mb-4">Add Your Skills</h3>

      {/* Input Section */}
      <div className="mb-6">
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
            placeholder="Enter a skill (e.g., React, Python)..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleAddSkill}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <Plus size={20} /> Add
          </button>
        </div>

        {/* Suggested Skills */}
        <div className="mb-4">
          <p className="text-sm font-semibold text-gray-600 mb-2">Suggested Skills:</p>
          <div className="flex flex-wrap gap-2">
            {commonSkills
              .filter(skill => !skills.includes(skill))
              .slice(0, 8)
              .map(skill => (
                <button
                  key={skill}
                  onClick={() => handleAddSuggestedSkill(skill)}
                  className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-gray-300 transition"
                >
                  + {skill}
                </button>
              ))}
          </div>
        </div>
      </div>

      {/* Skills List */}
      <div>
        <p className="font-semibold mb-3">Your Skills ({skills.length})</p>
        <div className="space-y-2">
          {skills.map(skill => (
            <div
              key={skill}
              className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border border-gray-200"
            >
              <div className="flex-1">
                <p className="font-medium">{skill}</p>
                {showProficiency && (
                  <select
                    value={proficiency[skill] || 'Intermediate'}
                    onChange={(e) => handleProficiencyChange(skill, e.target.value)}
                    className="text-sm text-gray-600 mt-1 p-1 border border-gray-200 rounded"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Expert">Expert</option>
                  </select>
                )}
              </div>
              <button
                onClick={() => handleRemoveSkill(skill)}
                className="text-red-500 hover:text-red-700 p-2"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
        {skills.length === 0 && (
          <p className="text-gray-500 text-center py-4">No skills added yet</p>
        )}
      </div>
    </div>
  );
};

export default SkillInputForm;
