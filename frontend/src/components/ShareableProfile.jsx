/**
 * Shareable Profile Component
 * Allows users to generate and share their skill profile
 */

import React, { useState } from 'react';
import { Share2, Copy, Check, ExternalLink } from 'lucide-react';

const ShareableProfile = ({ userEmail, userName, skills }) => {
  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState('');

  const generateShareUrl = () => {
    // In a real app, this would create a unique shareable link
    // For now, we'll create a mock URL
    const baseUrl = window.location.origin;
    const profileId = btoa(userEmail).replace(/=/g, ''); // Simple encoding
    const url = `${baseUrl}/shared-profile/${profileId}`;
    setShareUrl(url);
    return url;
  };

  const copyToClipboard = async () => {
    const url = shareUrl || generateShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const shareOnSocial = (platform) => {
    const url = shareUrl || generateShareUrl();
    const text = `Check out my skill profile! I'm building my career in tech. ${url}`;

    let shareUrl = '';
    switch (platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      default:
        return;
    }

    window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-2 mb-4">
        <Share2 className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-800">Share Your Profile</h3>
      </div>

      <p className="text-sm text-gray-600 mb-4">
        Generate a shareable link to showcase your skills and progress to potential employers or mentors.
      </p>

      {!shareUrl ? (
        <button
          onClick={generateShareUrl}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition mb-4"
        >
          Generate Share Link
        </button>
      ) : (
        <div className="space-y-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={shareUrl}
              readOnly
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-sm"
            />
            <button
              onClick={copyToClipboard}
              className="bg-gray-600 hover:bg-gray-700 text-white p-2 rounded-lg transition"
              title="Copy to clipboard"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => shareOnSocial('linkedin')}
              className="flex-1 bg-blue-700 hover:bg-blue-800 text-white py-2 px-3 rounded-lg text-sm transition"
            >
              LinkedIn
            </button>
            <button
              onClick={() => shareOnSocial('twitter')}
              className="flex-1 bg-blue-400 hover:bg-blue-500 text-white py-2 px-3 rounded-lg text-sm transition"
            >
              Twitter
            </button>
            <button
              onClick={() => shareOnSocial('facebook')}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-lg text-sm transition"
            >
              Facebook
            </button>
          </div>

          <div className="text-xs text-gray-500 text-center">
            Share your journey and inspire others! 🚀
          </div>
        </div>
      )}
    </div>
  );
};

export default ShareableProfile;