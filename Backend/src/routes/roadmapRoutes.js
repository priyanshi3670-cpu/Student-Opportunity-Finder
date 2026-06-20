const express = require('express');
const router = express.Router();
const { getRoadmaps, saveRoadmap, updateCompletedSteps, generateAIRoadmap } = require('../controllers/roadmapController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', getRoadmaps);
router.post('/', saveRoadmap);
router.put('/:id/steps', updateCompletedSteps);
router.post('/generate', generateAIRoadmap);

module.exports = router;
