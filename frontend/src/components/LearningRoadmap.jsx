/**
 * Learning Roadmap Component
 */

import React, { useState } from 'react';
import { CheckCircle, Circle, Book, Play, Code } from 'lucide-react';

const LearningRoadmap = ({ roadmap, onStepStatusUpdate }) => {
  const [expandedStep, setExpandedStep] = useState(null);

  const getResourceIcon = (type) => {
    switch (type) {
      case 'Course':
        return <Book className="w-4 h-4" />;
      case 'YouTube':
      case 'Video':
        return <Play className="w-4 h-4" />;
      case 'Project':
        return <Code className="w-4 h-4" />;
      default:
        return <Book className="w-4 h-4" />;
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-green-100 text-green-800';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'Advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'text-green-600';
      case 'In Progress':
        return 'text-blue-600';
      case 'Not Started':
        return 'text-gray-600';
      default:
        return 'text-gray-600';
    }
  };

  if (!roadmap || !roadmap.steps || roadmap.steps.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6 text-center">
        <p className="text-gray-500">No roadmap available. Generate one by analyzing your skills.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">Your Learning Roadmap</h2>
        <p className="text-gray-600">Total Duration: {roadmap.totalDuration}</p>
      </div>

      <div className="relative">
        {/* Timeline Line */}
        <div className="hidden md:block absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-400 to-green-400" />

        {/* Steps */}
        <div className="space-y-6">
          {roadmap.steps.map((step, index) => (
            <div key={step.stepNumber} className="relative md:pl-20">
              {/* Timeline Circle */}
              <div className="hidden md:block absolute -left-3.5 top-1 w-6 h-6 bg-white border-4 border-blue-500 rounded-full" />

              {/* Step Card */}
              <div className="bg-gray-50 rounded-lg border border-gray-200 overflow-hidden">
                <div
                  className="p-4 cursor-pointer hover:bg-gray-100 transition"
                  onClick={() =>
                    setExpandedStep(expandedStep === step.stepNumber ? null : step.stepNumber)
                  }
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                          {step.stepNumber}
                        </span>
                        <h3 className="text-lg font-semibold text-gray-800">{step.skill}</h3>
                      </div>
                      <p className="text-gray-600 text-sm ml-10">{step.description}</p>
                      <div className="flex gap-2 mt-2 ml-10">
                        <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(step.difficulty)}`}>
                          {step.difficulty}
                        </span>
                        <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-full">
                          ⏱️ {step.duration}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full font-semibold ${getStatusColor(step.status)} bg-gray-200`}>
                          {step.status}
                        </span>
                      </div>
                    </div>
                    <button
                      className="text-gray-600 hover:text-gray-800"
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedStep(expandedStep === step.stepNumber ? null : step.stepNumber);
                      }}
                    >
                      {expandedStep === step.stepNumber ? '▼' : '▶'}
                    </button>
                  </div>
                </div>

                {/* Expanded Content */}
                {expandedStep === step.stepNumber && (
                  <div className="border-t border-gray-200 p-4 bg-white">
                    {/* Resources */}
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-800 mb-3">📚 Learning Resources</h4>
                      <div className="space-y-2">
                        {step.resources && step.resources.length > 0 ? (
                          step.resources.map((resource, idx) => (
                            <a
                              key={idx}
                              href={resource.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition"
                            >
                              <span className="text-blue-600">{getResourceIcon(resource.type)}</span>
                              <div className="flex-1">
                                <p className="font-medium text-gray-800 text-sm">{resource.title}</p>
                                <p className="text-xs text-gray-600">
                                  {resource.type} • {resource.duration}
                                </p>
                              </div>
                              <span className="text-blue-600 text-lg">↗</span>
                            </a>
                          ))
                        ) : (
                          <p className="text-gray-500 text-sm">No resources available</p>
                        )}
                      </div>
                    </div>

                    {/* Projects */}
                    {step.projects && step.projects.length > 0 && (
                      <div className="mb-4">
                        <h4 className="font-semibold text-gray-800 mb-3">🚀 Practice Projects</h4>
                        <div className="space-y-2">
                          {step.projects.map((project, idx) => (
                            <div key={idx} className="p-3 bg-green-50 rounded-lg">
                              <p className="font-medium text-gray-800 text-sm">{project.title}</p>
                              <p className="text-xs text-gray-600 mt-1">{project.description}</p>
                              <div className="flex flex-wrap gap-1 mt-2">
                                {project.technologies.map((tech, tidx) => (
                                  <span key={tidx} className="bg-green-200 text-green-800 text-xs px-2 py-1 rounded">
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Status Update */}
                    <div className="flex gap-2">
                      {['Not Started', 'In Progress', 'Completed'].map(status => (
                        <button
                          key={status}
                          onClick={() =>
                            onStepStatusUpdate?.(roadmap._id, step.stepNumber, status)
                          }
                          className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition ${
                            step.status === status
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                          }`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LearningRoadmap;
