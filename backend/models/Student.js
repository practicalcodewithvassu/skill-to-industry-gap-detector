const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    degree: {
      type: String,
      default: 'Bachelor of Technology',
    },
    currentYear: {
      type: String,
      enum: ['1st', '2nd', '3rd', '4th', 'Graduated'],
      default: '3rd',
    },
    skills: {
      type: [String],
      default: [],
    },
    proficiency: {
      // Mapping of skill -> proficiency level (Beginner, Intermediate, Advanced, Expert)
      type: Map,
      of: String,
      default: new Map(),
    },
    coursesCompleted: {
      type: [String],
      default: [],
    },
    projects: [
      {
        title: String,
        description: String,
        technologies: [String],
        link: String,
      },
    ],
    interests: {
      type: [String],
      default: [],
    },
    resumeUrl: String,
    resumeExtractedSkills: {
      type: [String],
      default: [],
    },
    targetRole: String,
    analysisHistory: [
      {
        roleId: mongoose.Schema.Types.ObjectId,
        timestamp: { type: Date, default: Date.now },
        results: mongoose.Schema.Types.Mixed,
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Student', StudentSchema);
