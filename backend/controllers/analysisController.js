/**
 * Skill Analysis Controller
 */

const Student = require('../models/Student');
const Role = require('../models/Role');
const SkillGapDetectionService = require('../services/skillGapDetectionService');
const AIRoadmapService = require('../services/aiRoadmapService');

class AnalysisController {
  /**
   * Analyze skill gaps between student and role
   */
  static async analyzeSkillGaps(req, res) {
    try {
      const { studentEmail, roleName } = req.body;

      // Fetch student profile
      const student = await Student.findOne({ email: studentEmail });
      if (!student) {
        return res.status(404).json({
          success: false,
          message: 'Student not found',
        });
      }

      // Fetch role details
      const role = await Role.findOne({ roleName });
      if (!role) {
        return res.status(404).json({
          success: false,
          message: 'Role not found',
        });
      }

      // Detect skill gaps
      const analysisData = await SkillGapDetectionService.detectGaps(student, role);

      // Save analysis to database
      const savedAnalysis = await SkillGapDetectionService.saveAnalysis(student._id, role._id, analysisData);

      // Update student's target role and analysis history
      student.targetRole = roleName;
      student.analysisHistory.push({
        roleId: role._id,
        timestamp: new Date(),
        results: analysisData,
      });
      await student.save();

      res.status(200).json({
        success: true,
        message: 'Analysis completed',
        data: {
          analysisId: savedAnalysis._id,
          ...analysisData,
        },
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Get analysis history for student
   */
  static async getAnalysisHistory(req, res) {
    try {
      const { studentEmail } = req.query;

      const student = await Student.findOne({ email: studentEmail });
      if (!student) {
        return res.status(404).json({
          success: false,
          message: 'Student not found',
        });
      }

      const history = await SkillGapDetectionService.getAnalysisHistory(student._id);

      res.status(200).json({
        success: true,
        data: history,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Get detailed analysis by ID
   */
  static async getAnalysisById(req, res) {
    try {
      const { analysisId } = req.params;

      const analysis = await require('../models/SkillAnalysis').findById(analysisId);

      if (!analysis) {
        return res.status(404).json({
          success: false,
          message: 'Analysis not found',
        });
      }

      res.status(200).json({
        success: true,
        data: analysis,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Create and get learning roadmap for student
   */
  static async generateRoadmap(req, res) {
    try {
      const { studentEmail, roleName } = req.body;

      // Fetch student and role
      const student = await Student.findOne({ email: studentEmail });
      if (!student) {
        return res.status(404).json({
          success: false,
          message: 'Student not found',
        });
      }

      const role = await Role.findOne({ roleName });
      if (!role) {
        return res.status(404).json({
          success: false,
          message: 'Role not found',
        });
      }

      // Get latest analysis
      const latestAnalysis = student.analysisHistory
        .sort((a, b) => b.timestamp - a.timestamp)
        .find(a => a.roleId.toString() === role._id.toString());

      if (!latestAnalysis) {
        return res.status(400).json({
          success: false,
          message: 'Please run skill analysis first',
        });
      }

      // Generate roadmap
      const roadmapData = await AIRoadmapService.generateRoadmap(
        student,
        role,
        latestAnalysis.results
      );

      // Save roadmap
      const savedRoadmap = await AIRoadmapService.saveRoadmap(
        student._id,
        role._id,
        roadmapData
      );

      res.status(200).json({
        success: true,
        message: 'Roadmap generated successfully',
        data: savedRoadmap,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Get existing roadmap
   */
  static async getRoadmap(req, res) {
    try {
      const { studentEmail, roleName } = req.query;

      const student = await Student.findOne({ email: studentEmail });
      if (!student) {
        return res.status(404).json({
          success: false,
          message: 'Student not found',
        });
      }

      const role = await Role.findOne({ roleName });
      if (!role) {
        return res.status(404).json({
          success: false,
          message: 'Role not found',
        });
      }

      const roadmap = await AIRoadmapService.getRoadmap(student._id, role._id);

      if (!roadmap) {
        return res.status(404).json({
          success: false,
          message: 'Roadmap not found. Generate one first.',
        });
      }

      res.status(200).json({
        success: true,
        data: roadmap,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Update roadmap step status
   */
  static async updateRoadmapStepStatus(req, res) {
    try {
      const { roadmapId, stepNumber, status } = req.body;

      const updatedRoadmap = await AIRoadmapService.updateStepStatus(roadmapId, stepNumber, status);

      if (!updatedRoadmap) {
        return res.status(404).json({
          success: false,
          message: 'Roadmap not found',
        });
      }

      res.status(200).json({
        success: true,
        message: 'Step status updated',
        data: updatedRoadmap,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Compare multiple roles
   */
  static async compareRoles(req, res) {
    try {
      const { studentEmail, roleNames } = req.body;

      const student = await Student.findOne({ email: studentEmail });
      if (!student) {
        return res.status(404).json({
          success: false,
          message: 'Student not found',
        });
      }

      const comparisons = [];

      for (const roleName of roleNames) {
        const role = await Role.findOne({ roleName });
        if (role) {
          const analysis = await SkillGapDetectionService.detectGaps(student, role);
          comparisons.push({
            roleName,
            ...analysis,
          });
        }
      }

      // Sort by readiness score descending
      comparisons.sort((a, b) => b.readinessScore - a.readinessScore);

      res.status(200).json({
        success: true,
        data: comparisons,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = AnalysisController;
