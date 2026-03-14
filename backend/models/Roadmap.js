const mongoose = require('mongoose');

const RoadmapSchema = new mongoose.Schema(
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
    steps: [
      {
        stepNumber: Number,
        skill: String,
        description: String,
        duration: String,
        difficulty: {
          type: String,
          enum: ['Beginner', 'Intermediate', 'Advanced'],
        },
        resources: [
          {
            title: String,
            type: {
              type: String,
              enum: ['Course', 'Book', 'YouTube', 'Documentation', 'Project'],
            },
            link: String,
            duration: String,
          },
        ],
        projects: [
          {
            title: String,
            description: String,
            technologies: [String],
          },
        ],
        status: {
          type: String,
          enum: ['Not Started', 'In Progress', 'Completed'],
          default: 'Not Started',
        },
      },
    ],
    totalDuration: String,
    aiGenerated: {
      type: Boolean,
      default: false,
    },
    generatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Roadmap', RoadmapSchema);
