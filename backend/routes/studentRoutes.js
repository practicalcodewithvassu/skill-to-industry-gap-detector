/**
 * Student Routes
 */

const express = require('express');
const multer = require('multer');
const StudentController = require('../controllers/studentController');

const router = express.Router();

// Configure multer for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/resumes/');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage });

// Routes
router.post('/profile', StudentController.createOrUpdateProfile);
router.get('/profile', StudentController.getProfile);
router.get('/all', StudentController.getAllStudents);
router.post('/skills/add', StudentController.addSkills);
router.post('/skills/remove', StudentController.removeSkill);
router.post('/resume/upload', upload.single('resume'), StudentController.uploadResume);
router.delete('/profile', StudentController.deleteProfile);

module.exports = router;
