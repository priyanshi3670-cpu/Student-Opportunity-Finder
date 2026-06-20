const express = require('express');
const router = express.Router();
const { 
  createOpportunity, 
  getOpportunities, 
  getOpportunityById, 
  updateOpportunity, 
  deleteOpportunity 
} = require('../controllers/opportunityController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', getOpportunities);
router.get('/:id', getOpportunityById);

// Protected routes
router.post('/', protect, authorize('employer', 'admin'), createOpportunity);
router.put('/:id', protect, authorize('employer', 'admin'), updateOpportunity);
router.delete('/:id', protect, authorize('employer', 'admin'), deleteOpportunity);

module.exports = router;
