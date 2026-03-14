/**
 * Role Controller
 */

const Role = require('../models/Role');

class RoleController {
  /**
   * Create a new role
   */
  static async createRole(req, res) {
    try {
      const { roleName, category, requiredSkills, description, recommendedProjects, trendingSkills } =
        req.body;

      const newRole = new Role({
        roleName,
        category,
        requiredSkills,
        description,
        recommendedProjects,
        trendingSkills,
      });

      await newRole.save();

      res.status(201).json({
        success: true,
        message: 'Role created successfully',
        data: newRole,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Get all roles
   */
  static async getAllRoles(req, res) {
    try {
      const roles = await Role.find().sort({ createdAt: -1 });

      res.status(200).json({
        success: true,
        data: roles,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Get role by ID
   */
  static async getRoleById(req, res) {
    try {
      const { id } = req.params;

      const role = await Role.findById(id);

      if (!role) {
        return res.status(404).json({
          success: false,
          message: 'Role not found',
        });
      }

      res.status(200).json({
        success: true,
        data: role,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Get role by name
   */
  static async getRoleByName(req, res) {
    try {
      const { roleName } = req.query;

      if (!roleName) {
        return res.status(400).json({
          success: false,
          message: 'Role name is required',
        });
      }

      const role = await Role.findOne({ roleName: { $regex: roleName, $options: 'i' } });

      if (!role) {
        return res.status(404).json({
          success: false,
          message: 'Role not found',
        });
      }

      res.status(200).json({
        success: true,
        data: role,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Get roles by category
   */
  static async getRolesByCategory(req, res) {
    try {
      const { category } = req.query;

      if (!category) {
        return res.status(400).json({
          success: false,
          message: 'Category is required',
        });
      }

      const roles = await Role.find({ category });

      res.status(200).json({
        success: true,
        data: roles,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Update role
   */
  static async updateRole(req, res) {
    try {
      const { id } = req.params;
      const { roleName, category, requiredSkills, description, recommendedProjects, trendingSkills } =
        req.body;

      const role = await Role.findByIdAndUpdate(
        id,
        {
          roleName,
          category,
          requiredSkills,
          description,
          recommendedProjects,
          trendingSkills,
        },
        { new: true }
      );

      if (!role) {
        return res.status(404).json({
          success: false,
          message: 'Role not found',
        });
      }

      res.status(200).json({
        success: true,
        message: 'Role updated successfully',
        data: role,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Delete role
   */
  static async deleteRole(req, res) {
    try {
      const { id } = req.params;

      const role = await Role.findByIdAndDelete(id);

      if (!role) {
        return res.status(404).json({
          success: false,
          message: 'Role not found',
        });
      }

      res.status(200).json({
        success: true,
        message: 'Role deleted successfully',
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Get skills trending analysis
   */
  static async getTrendingSkills(req, res) {
    try {
      const roles = await Role.find();

      const skillTrending = {};
      const skillDemand = {};

      roles.forEach(role => {
        role.requiredSkills.forEach(skill => {
          skillTrending[skill] = (skillTrending[skill] || 0) + 1;
          skillDemand[skill] = (skillDemand[skill] || 0) + role.jobOpenings;
        });
      });

      const trending = Object.entries(skillTrending)
        .map(([skill, count]) => ({
          skill,
          frequency: count,
          demand: skillDemand[skill] || 0,
        }))
        .sort((a, b) => b.frequency - a.frequency)
        .slice(0, 20);

      res.status(200).json({
        success: true,
        data: trending,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = RoleController;
