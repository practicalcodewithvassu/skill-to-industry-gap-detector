/**
 * Main App Component with Routing
 */

import React, { useEffect, useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from 'react-router-dom';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import AnalysisPage from './pages/AnalysisPage';
import RoadmapPage from './pages/RoadmapPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import SharedProfilePage from './pages/SharedProfilePage';
import SettingsPage from './pages/SettingsPage';
import CareerAdvisor from './components/CareerAdvisor';
import DarkModeToggle from './components/DarkModeToggle';
import { ToastProvider } from './components/ToastContext';
import './index.css';

// Navigation Header Component
const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [loggedIn, setLoggedIn] = useState(Boolean(localStorage.getItem('studentEmail')));

  const isHome = location.pathname === '/';

  useEffect(() => {
    const updateAuth = () => setLoggedIn(Boolean(localStorage.getItem('studentEmail')));

    window.addEventListener('storage', updateAuth);
    window.addEventListener('authChange', updateAuth);

    return () => {
      window.removeEventListener('storage', updateAuth);
      window.removeEventListener('authChange', updateAuth);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('studentEmail');
    window.dispatchEvent(new Event('authChange'));
    navigate('/');
  };

  return (
    <>
      <nav className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <a href="/" className="text-2xl font-bold text-blue-600">
            🎯 Skill Gap Detector
          </a>
          <div className="flex gap-6 items-center">
            <a href="/" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition">
              Home
            </a>
            {!isHome && (
              <>
                {loggedIn ? (
                  <>
                    <a href="/profile" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition">
                      Profile
                    </a>
                    <a href="/analysis" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition">
                      Analysis
                    </a>
                    <a href="/settings" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition">
                      Settings
                    </a>
                    <button
                      onClick={handleLogout}
                      className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <a href="/login" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition">
                      Login
                    </a>
                    <a href="/register" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition">
                      Register
                    </a>
                  </>
                )}
              </>
            )}
            <DarkModeToggle />
          </div>
        </div>
      </nav>

      {/* Professional Footer */}
      {!isHome && (
        <footer className="bg-gray-100 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-auto">
          <div className="max-w-6xl mx-auto px-4 py-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white mb-2">🎯 Skill Gap Detector</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  AI-powered career intelligence platform
                </p>
              </div>
              <div>
                <h4 className="font-medium text-gray-800 dark:text-white mb-2">Features</h4>
                <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                  <li>Skill Analysis</li>
                  <li>Learning Roadmap</li>
                  <li>Career Advisor</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-800 dark:text-white mb-2">Support</h4>
                <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                  <li>Help Center</li>
                  <li>Contact Us</li>
                  <li>Privacy Policy</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-800 dark:text-white mb-2">Connect</h4>
                <div className="flex space-x-3">
                  <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600">LinkedIn</a>
                  <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600">Twitter</a>
                  <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600">GitHub</a>
                </div>
              </div>
            </div>
            <div className="border-t border-gray-200 dark:border-gray-700 mt-6 pt-4 text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                © 2024 Skill Gap Detector. Built with ❤️ for career growth.
              </p>
            </div>
          </div>
        </footer>
      )}
    </>
  );
};

function App() {
  const isAuthenticated = () => Boolean(localStorage.getItem('studentEmail'));

  useEffect(() => {
    console.log('✅ Project set up: frontend is running');
  }, []);

  return (
    <ToastProvider>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/profile"
            element={isAuthenticated() ? <ProfilePage /> : <Navigate to="/login" />}
          />
          <Route
            path="/analysis"
            element={isAuthenticated() ? <AnalysisPage /> : <Navigate to="/login" />}
          />
          <Route
            path="/roadmap"
            element={isAuthenticated() ? <RoadmapPage /> : <Navigate to="/login" />}
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/shared-profile/:profileId" element={<SharedProfilePage />} />        <Route
          path="/settings"
          element={isAuthenticated() ? <SettingsPage /> : <Navigate to="/login" />}
        />          <Route path="/dashboard" element={<Navigate to="/analysis" replace />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
        <CareerAdvisor />
      </Router>
    </ToastProvider>
  );
}

export default App;
