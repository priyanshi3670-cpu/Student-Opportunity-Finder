const express = require('express');
const router = express.Router();
const multer = require('multer');
const { analyzeResume, getResumeHistory } = require('../controllers/resumeController');
const { protect } = require('../middleware/authMiddleware');

// Configure multer memory storage
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB
});

router.use(protect);

router.post('/analyze', upload.single('resume'), analyzeResume);
router.get('/history', getResumeHistory);

module.exports = router;
