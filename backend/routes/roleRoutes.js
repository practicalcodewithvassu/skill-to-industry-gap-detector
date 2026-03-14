/**
 * Role Routes
 */

const express = require('express');
const RoleController = require('../controllers/roleController');

const router = express.Router();

router.post('/create', RoleController.createRole);
router.get('/all', RoleController.getAllRoles);
router.get('/id/:id', RoleController.getRoleById);
router.get('/name', RoleController.getRoleByName);
router.get('/category', RoleController.getRolesByCategory);
router.put('/update/:id', RoleController.updateRole);
router.delete('/delete/:id', RoleController.deleteRole);
router.get('/trending/skills', RoleController.getTrendingSkills);

module.exports = router;
