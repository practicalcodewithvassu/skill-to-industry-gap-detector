/**
 * Analysis Routes
 */

const express = require('express');
const AnalysisController = require('../controllers/analysisController');

const router = express.Router();

router.post('/analyze', AnalysisController.analyzeSkillGaps);
router.get('/history', AnalysisController.getAnalysisHistory);
router.get('/analysis/:analysisId', AnalysisController.getAnalysisById);
router.post('/roadmap/generate', AnalysisController.generateRoadmap);
router.get('/roadmap', AnalysisController.getRoadmap);
router.put('/roadmap/step-status', AnalysisController.updateRoadmapStepStatus);
router.post('/compare', AnalysisController.compareRoles);

module.exports = router;
