const mongoose = require('mongoose');

const SkillAnalysisSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    roleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Role',
      required: true,
    },
    matchedSkills: [String],
    missingSkills: [String],
    partialSkills: [String],
    readinessScore: {
      type: Number,
      min: 0,
      max: 100,
    },
    strengthAreas: [String],
    weakAreas: [String],
    recommendations: [String],
    estimatedTimeToReady: String,
    analysisDate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('SkillAnalysis', SkillAnalysisSchema);
