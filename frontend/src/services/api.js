/**
 * API Service for frontend
 * Handles all HTTP requests to the backend
 */

import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Student API calls
export const studentAPI = {
  createProfile: (profileData) =>
    apiClient.post('/students/profile', profileData),
  
  getProfile: (email) =>
    apiClient.get('/students/profile', { params: { email } }),
  
  getAllStudents: () =>
    apiClient.get('/students/all'),
  
  addSkills: (email, skills, proficiency) =>
    apiClient.post('/students/skills/add', { email, skills, proficiency }),
  
  removeSkill: (email, skill) =>
    apiClient.post('/students/skills/remove', { email, skill }),
  
  uploadResume: (email, file) => {
    const formData = new FormData();
    formData.append('email', email);
    formData.append('resume', file);
    return apiClient.post('/students/resume/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  
  deleteProfile: (email) =>
    apiClient.delete('/students/profile', { params: { email } }),
};

// Role API calls
export const roleAPI = {
  getAllRoles: () =>
    apiClient.get('/roles/all'),
  
  getRoleById: (id) =>
    apiClient.get(`/roles/id/${id}`),
  
  getRoleByName: (roleName) =>
    apiClient.get('/roles/name', { params: { roleName } }),
  
  getRolesByCategory: (category) =>
    apiClient.get('/roles/category', { params: { category } }),
  
  createRole: (roleData) =>
    apiClient.post('/roles/create', roleData),
  
  updateRole: (id, roleData) =>
    apiClient.put(`/roles/update/${id}`, roleData),
  
  deleteRole: (id) =>
    apiClient.delete(`/roles/delete/${id}`),
  
  getTrendingSkills: () =>
    apiClient.get('/roles/trending/skills'),
};

// Analysis API calls
export const analysisAPI = {
  analyzeSkillGaps: (studentEmail, roleName) =>
    apiClient.post('/analysis/analyze', { studentEmail, roleName }),
  
  getAnalysisHistory: (studentEmail) =>
    apiClient.get('/analysis/history', { params: { studentEmail } }),
  
  getAnalysisById: (analysisId) =>
    apiClient.get(`/analysis/analysis/${analysisId}`),
  
  generateRoadmap: (studentEmail, roleName) =>
    apiClient.post('/analysis/roadmap/generate', { studentEmail, roleName }),
  
  getRoadmap: (studentEmail, roleName) =>
    apiClient.get('/analysis/roadmap', { 
      params: { studentEmail, roleName } 
    }),
  
  updateRoadmapStepStatus: (roadmapId, stepNumber, status) =>
    apiClient.put('/analysis/roadmap/step-status', { 
      roadmapId, 
      stepNumber, 
      status 
    }),
  
  compareRoles: (studentEmail, roleNames) =>
    apiClient.post('/analysis/compare', { studentEmail, roleNames }),
};

export default apiClient;
