/**
 * Export Report Component
 * Allows users to export their skill analysis as a report
 */

import React from 'react';
import { Download, FileText, Share2 } from 'lucide-react';
import { useToast } from './ToastContext';

const ExportReport = ({ userData, analysisData }) => {
  const { showSuccess, showError } = useToast();

  const generateReport = () => {
    const report = {
      generatedAt: new Date().toISOString(),
      user: {
        name: userData.name,
        email: userData.email,
        degree: userData.degree,
        year: userData.currentYear
      },
      skills: userData.skills,
      analysis: analysisData || {
        readinessScore: 0,
        gaps: [],
        recommendations: []
      }
    };
    return report;
  };

  const exportAsJSON = () => {
    try {
      const report = generateReport();
      const dataStr = JSON.stringify(report, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });

      const link = document.createElement('a');
      link.href = URL.createObjectURL(dataBlob);
      link.download = `skill-report-${userData.name || 'user'}-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      showSuccess('Report exported successfully!');
    } catch (error) {
      showError('Failed to export report');
    }
  };

  const exportAsText = () => {
    try {
      const report = generateReport();
      let textContent = `SKILL GAP ANALYSIS REPORT\n`;
      textContent += `Generated on: ${new Date().toLocaleDateString()}\n\n`;

      textContent += `USER PROFILE\n`;
      textContent += `Name: ${report.user.name}\n`;
      textContent += `Email: ${report.user.email}\n`;
      textContent += `Degree: ${report.user.degree}\n`;
      textContent += `Year: ${report.user.year}\n\n`;

      textContent += `SKILLS\n`;
      report.skills.forEach(skill => {
        textContent += `- ${skill.name}: ${skill.level || 'Not specified'}\n`;
      });

      textContent += `\nANALYSIS\n`;
      textContent += `Readiness Score: ${report.analysis.readinessScore}%\n\n`;

      textContent += `Skill Gaps:\n`;
      report.analysis.gaps?.forEach(gap => {
        textContent += `- ${gap}\n`;
      });

      textContent += `\nRecommendations:\n`;
      report.analysis.recommendations?.forEach(rec => {
        textContent += `- ${rec}\n`;
      });

      const dataBlob = new Blob([textContent], { type: 'text/plain' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(dataBlob);
      link.download = `skill-report-${userData.name || 'user'}-${new Date().toISOString().split('T')[0]}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      showSuccess('Text report exported successfully!');
    } catch (error) {
      showError('Failed to export text report');
    }
  };

  const shareReport = () => {
    const report = generateReport();
    const shareText = `Check out my skill analysis report! Readiness Score: ${report.analysis.readinessScore}%`;
    const shareUrl = window.location.origin;

    if (navigator.share) {
      navigator.share({
        title: 'Skill Gap Analysis Report',
        text: shareText,
        url: shareUrl
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      showSuccess('Report link copied to clipboard!');
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <div className="flex items-center gap-2 mb-4">
        <Download className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Export Report</h3>
      </div>

      <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
        Download your skill analysis report or share it with others.
      </p>

      <div className="space-y-3">
        <button
          onClick={exportAsJSON}
          className="w-full flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition"
        >
          <FileText size={16} />
          Export as JSON
        </button>

        <button
          onClick={exportAsText}
          className="w-full flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg transition"
        >
          <FileText size={16} />
          Export as Text
        </button>

        <button
          onClick={shareReport}
          className="w-full flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg transition"
        >
          <Share2 size={16} />
          Share Report
        </button>
      </div>

      <div className="mt-4 text-xs text-gray-500 dark:text-gray-400">
        📊 Reports include your skills, analysis, and recommendations
      </div>
    </div>
  );
};

export default ExportReport;