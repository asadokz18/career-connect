import express from 'express';
import {
  getAdminStats,
  getAllUsers,
  toggleVerifyUser,
  deleteUser,
  getReportedJobs,
  resolveReport
} from '../controllers/adminController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect, authorize('admin'));

router.get('/stats', getAdminStats);
router.get('/users', getAllUsers);
router.put('/users/:id/verify', toggleVerifyUser);
router.delete('/users/:id', deleteUser);
router.get('/reports', getReportedJobs);
router.put('/reports/:id', resolveReport);

export default router;
