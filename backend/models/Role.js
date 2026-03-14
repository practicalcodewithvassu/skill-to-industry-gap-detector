const mongoose = require('mongoose');

const RoleSchema = new mongoose.Schema(
  {
    roleName: {
      type: String,
      required: true,
      unique: true,
    },
    category: {
      type: String,
      enum: ['Software Development', 'Data Science', 'AI/ML', 'DevOps', 'Cloud', 'IoT', 'Cybersecurity', 'Frontend', 'Backend', 'Full Stack'],
      required: true,
    },
    requiredSkills: {
      type: [String],
      required: true,
    },
    skillLevels: {
      // Mapping skill -> required proficiency
      type: Map,
      of: String,
      default: new Map(),
    },
    description: String,
    averageSalary: {
      type: Number,
      default: 0,
    },
    jobOpenings: {
      type: Number,
      default: 0,
    },
    growthRate: {
      type: String,
      default: 'High',
    },
    recommendedProjects: [
      {
        title: String,
        description: String,
        technologies: [String],
      },
    ],
    trendingSkills: {
      type: [String],
      default: [],
    },
    marketDemand: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Role', RoleSchema);
