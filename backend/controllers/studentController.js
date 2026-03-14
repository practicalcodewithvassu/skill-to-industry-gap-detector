/**
 * Student Profile Controller
 */

const Student = require('../models/Student');
const ResumeParserService = require('../services/resumeParserService');

class StudentController {
  /**
   * Create or update student profile
   */
  static async createOrUpdateProfile(req, res) {
    try {
      const { name, email, degree, currentYear, skills, coursesCompleted, projects, interests } =
        req.body;

      let student = await Student.findOne({ email });

      if (student) {
        // Update existing
        student.name = name || student.name;
        student.degree = degree || student.degree;
        student.currentYear = currentYear || student.currentYear;
        if (skills) student.skills = [...new Set([...student.skills, ...skills])];
        if (coursesCompleted)
          student.coursesCompleted = [...new Set([...student.coursesCompleted, ...coursesCompleted])];
        if (interests) student.interests = interests;
        if (projects) student.projects = projects;
      } else {
        // Create new
        student = new Student({
          name,
          email,
          degree,
          currentYear,
          skills: skills || [],
          coursesCompleted: coursesCompleted || [],
          projects: projects || [],
          interests: interests || [],
        });
      }

      await student.save();

      res.status(200).json({
        success: true,
        message: 'Profile saved successfully',
        data: student,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Get student profile
   */
  static async getProfile(req, res) {
    try {
      const { email } = req.query;

      if (!email) {
        return res.status(400).json({
          success: false,
          message: 'Email is required',
        });
      }

      const student = await Student.findOne({ email });

      if (!student) {
        return res.status(404).json({
          success: false,
          message: 'Student not found',
        });
      }

      res.status(200).json({
        success: true,
        data: student,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Add skills to profile
   */
  static async addSkills(req, res) {
    try {
      const { email, skills, proficiency } = req.body;

      const student = await Student.findOne({ email });

      if (!student) {
        return res.status(404).json({
          success: false,
          message: 'Student not found',
        });
      }

      if (skills) {
        student.skills = [...new Set([...student.skills, ...skills])];
      }

      if (proficiency) {
        proficiency.forEach(({ skill, level }) => {
          student.proficiency.set(skill, level);
        });
      }

      await student.save();

      res.status(200).json({
        success: true,
        message: 'Skills added successfully',
        data: student,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Remove skill from profile
   */
  static async removeSkill(req, res) {
    try {
      const { email, skill } = req.body;

      const student = await Student.findOne({ email });

      if (!student) {
        return res.status(404).json({
          success: false,
          message: 'Student not found',
        });
      }

      student.skills = student.skills.filter(s => s.toLowerCase() !== skill.toLowerCase());
      student.proficiency.delete(skill);

      await student.save();

      res.status(200).json({
        success: true,
        message: 'Skill removed successfully',
        data: student,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Upload and parse resume
   */
  static async uploadResume(req, res) {
    try {
      const { email } = req.body;
      const file = req.file;

      if (!file) {
        return res.status(400).json({
          success: false,
          message: 'No file uploaded',
        });
      }

      const student = await Student.findOne({ email });

      if (!student) {
        return res.status(404).json({
          success: false,
          message: 'Student not found',
        });
      }

      // Parse resume
      const parseResult = await ResumeParserService.parseResume(file.path);

      // Save to database
      student.resumeUrl = file.path;
      student.resumeExtractedSkills = parseResult.skills;
      student.skills = [...new Set([...student.skills, ...parseResult.skills])];

      await student.save();

      res.status(200).json({
        success: true,
        message: 'Resume parsed successfully',
        extractedSkills: parseResult.skills,
        data: student,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Get all students
   */
  static async getAllStudents(req, res) {
    try {
      const students = await Student.find();

      res.status(200).json({
        success: true,
        data: students,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Delete student profile
   */
  static async deleteProfile(req, res) {
    try {
      const { email } = req.query;

      const student = await Student.findOneAndDelete({ email });

      if (!student) {
        return res.status(404).json({
          success: false,
          message: 'Student not found',
        });
      }

      res.status(200).json({
        success: true,
        message: 'Profile deleted successfully',
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = StudentController;
