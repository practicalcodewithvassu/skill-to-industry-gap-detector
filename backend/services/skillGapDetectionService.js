/**
 * Skill Gap Detection Service
 * Core algorithm for comparing student skills with industry requirements
 */

const SkillAnalysis = require('../models/SkillAnalysis');

class SkillGapDetectionService {
  /**
   * Detect skill gaps between student profile and target role
   */
  static async detectGaps(studentProfile, roleProfile) {
    const studentSkills = studentProfile.skills.map(s => s.toLowerCase());
    const roleSkills = roleProfile.requiredSkills.map(s => s.toLowerCase());

    // Find matched, missing, and partial skills
    const matchedSkills = studentSkills.filter(skill =>
      roleSkills.includes(skill)
    );

    const missingSkills = roleSkills.filter(skill =>
      !studentSkills.includes(skill)
    );

    const partialSkills = this._findPartialMatches(studentSkills, roleSkills);

    // Calculate readiness score
    const readinessScore = this._calculateReadinessScore(
      matchedSkills,
      missingSkills,
      studentProfile.proficiency
    );

    // Identify strength and weak areas
    const { strengthAreas, weakAreas } = this._categorizeSkills(
      studentProfile,
      roleProfile,
      matchedSkills,
      missingSkills
    );

    // Generate recommendations
    const recommendations = this._generateRecommendations(
      missingSkills,
      weakAreas,
      readinessScore
    );

    // Estimate time to ready
    const estimatedTimeToReady = this._estimateTimeToReady(
      missingSkills.length,
      weakAreas.length
    );

    return {
      matchedSkills,
      missingSkills,
      partialSkills,
      readinessScore,
      strengthAreas,
      weakAreas,
      recommendations,
      estimatedTimeToReady,
    };
  }

  /**
   * Find partial skill matches (e.g., "React" matches "Frontend" category)
   */
  static _findPartialMatches(studentSkills, roleSkills) {
    const skillCategories = {
      frontend: ['react', 'vue', 'angular', 'html', 'css', 'javascript'],
      backend: ['nodejs', 'express', 'django', 'flask', 'java', 'python'],
      database: ['mongodb', 'mysql', 'postgresql', 'sql'],
      ml: ['tensorflow', 'pytorch', 'scikit-learn', 'keras', 'ml'],
      cloud: ['aws', 'gcp', 'azure', 'docker', 'kubernetes'],
    };

    const partial = [];

    for (const role of roleSkills) {
      const roleCategory = Object.keys(skillCategories).find(cat =>
        skillCategories[cat].includes(role.toLowerCase())
      );

      if (roleCategory) {
        for (const student of studentSkills) {
          if (
            skillCategories[roleCategory].includes(student.toLowerCase()) &&
            !roleSkills.includes(student.toLowerCase())
          ) {
            partial.push({ student, role, category: roleCategory });
            break;
          }
        }
      }
    }

    return partial;
  }

  /**
   * Calculate readiness score based on matched skills and proficiency
   */
  static _calculateReadinessScore(matchedSkills, missingSkills, proficiency) {
    const totalRequired = matchedSkills.length + missingSkills.length;
    if (totalRequired === 0) return 0;

    let score = (matchedSkills.length / totalRequired) * 100;

    // Adjust based on proficiency levels
    const proficiencyBoost = { Beginner: 0, Intermediate: 5, Advanced: 10, Expert: 15 };

    matchedSkills.forEach(skill => {
      const level = proficiency?.get?.(skill) || 'Beginner';
      score += proficiencyBoost[level] || 0;
    });

    return Math.min(Math.round(score), 100);
  }

  /**
   * Categorize skills into strength and weak areas
   */
  static _categorizeSkills(studentProfile, roleProfile, matchedSkills, missingSkills) {
    const strengthAreas = matchedSkills
      .filter(skill => {
        const profLevel = studentProfile.proficiency?.get?.(skill);
        return profLevel === 'Advanced' || profLevel === 'Expert';
      })
      .slice(0, 5);

    const weakAreas = [
      ...missingSkills.slice(0, 3),
      ...studentProfile.skills.filter(skill =>
        roleProfile.requiredSkills.includes(skill) &&
        (studentProfile.proficiency?.get?.(skill) === 'Beginner')
      ),
    ].slice(0, 5);

    return { strengthAreas, weakAreas };
  }

  /**
   * Generate actionable recommendations
   */
  static _generateRecommendations(missingSkills, weakAreas, readinessScore) {
    const recommendations = [];

    if (readinessScore >= 80) {
      recommendations.push('You are well-prepared! Focus on projects to strengthen your portfolio.');
      recommendations.push('Build a capstone project using your matched skills.');
    } else if (readinessScore >= 60) {
      recommendations.push(`Learn the ${missingSkills.length} missing crucial skills.`);
      recommendations.push('Strengthen weak areas before applying to jobs.');
    } else if (readinessScore >= 40) {
      recommendations.push('This role requires significant skill development.');
      recommendations.push('Start with foundational courses in missing core skills.');
      recommendations.push('Practice with beginner-friendly projects.');
    } else {
      recommendations.push('Consider starting with a different role or building fundamentals first.');
      recommendations.push('Build a strong foundation in programming basics.');
    }

    recommendations.push(`Prioritize learning: ${missingSkills.slice(0, 3).join(', ')}`);

    return recommendations;
  }

  /**
   * Estimate time to become ready for the role
   */
  static _estimateTimeToReady(missingSkillCount, weakAreaCount) {
    const totalGaps = missingSkillCount + weakAreaCount;

    if (totalGaps === 0) return 'Already Ready!';
    if (totalGaps <= 2) return '1-2 months';
    if (totalGaps <= 4) return '2-3 months';
    if (totalGaps <= 6) return '3-6 months';
    if (totalGaps <= 8) return '6-12 months';
    return '12+ months';
  }

  /**
   * Save analysis results to database
   */
  static async saveAnalysis(studentId, roleId, analysisData) {
    const analysis = new SkillAnalysis({
      studentId,
      roleId,
      ...analysisData,
    });

    return await analysis.save();
  }

  /**
   * Get analysis history for a student
   */
  static async getAnalysisHistory(studentId) {
    return await SkillAnalysis.find({ studentId })
      .sort({ analysisDate: -1 })
      .limit(10);
  }
}

module.exports = SkillGapDetectionService;
