/**
 * Register Page Component
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      setError('Please fill in all fields.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    // Placeholder register flow.
    // Replace with real API request to create a user.
    localStorage.setItem('studentEmail', email);
    window.dispatchEvent(new Event('authChange'));
    navigate('/profile');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-10 border border-white border-opacity-20">
        <h1 className="text-3xl font-bold text-white mb-6 text-center">Register</h1>
        {error && <p className="text-red-200 mb-4 text-sm">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="text-white text-sm">Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setError('');
                setEmail(e.target.value);
              }}
              className="mt-1 w-full px-4 py-3 rounded-lg bg-white text-gray-900 focus:outline-none"
              placeholder="you@example.com"
            />
          </label>
          <label className="block">
            <span className="text-white text-sm">Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setError('');
                setPassword(e.target.value);
              }}
              className="mt-1 w-full px-4 py-3 rounded-lg bg-white text-gray-900 focus:outline-none"
              placeholder="Create a password"
            />
          </label>
          <label className="block">
            <span className="text-white text-sm">Confirm Password</span>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => {
                setError('');
                setConfirmPassword(e.target.value);
              }}
              className="mt-1 w-full px-4 py-3 rounded-lg bg-white text-gray-900 focus:outline-none"
              placeholder="Confirm password"
            />
          </label>
          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition"
          >
            Register
          </button>
        </form>
        <p className="text-center text-sm text-white/80 mt-6">
          Already have an account?{' '}
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="font-semibold text-white underline"
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
