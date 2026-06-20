const express = require('express');
const router = express.Router();
const { 
  applyToOpportunity, 
  getMyApplications, 
  getOpportunityApplications, 
  updateApplicationStatus 
} = require('../controllers/applicationController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Student routes
router.post('/:opportunityId', protect, authorize('student'), applyToOpportunity);
router.get('/my', protect, authorize('student'), getMyApplications);

// Employer/Admin routes
router.get('/opportunity/:opportunityId', protect, authorize('employer', 'admin'), getOpportunityApplications);
router.put('/:id', protect, authorize('student', 'employer', 'admin'), updateApplicationStatus);

module.exports = router;
