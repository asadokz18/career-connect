import express from 'express';
import {
  applyForJob,
  getMyApplications,
  getEmployerApplications,
  updateApplicationStatus
} from '../controllers/applicationController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, applyForJob);
router.get('/my', protect, authorize('jobseeker', 'admin'), getMyApplications);
router.get('/employer', protect, authorize('employer', 'admin'), getEmployerApplications);
router.put('/:id/status', protect, authorize('employer', 'admin'), updateApplicationStatus);

export default router;
