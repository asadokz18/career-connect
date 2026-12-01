import { UserModel } from '../models/User.js';
import { JobModel } from '../models/Job.js';
import { ApplicationModel } from '../models/Application.js';
import { ReportModel } from '../models/Report.js';

// @desc    Get high-level stats for admin overview
// @route   GET /api/admin/stats
// @access  Private (Admin)
export const getAdminStats = async (req, res) => {
  try {
    const totalUsers = await UserModel.countDocuments();
    const totalJobSeekers = await UserModel.countDocuments({ role: 'jobseeker' });
    const totalEmployers = await UserModel.countDocuments({ role: 'employer' });
    const totalJobs = await JobModel.countDocuments();
    const activeJobs = await JobModel.countDocuments({ status: 'active' });
    const totalApplications = await ApplicationModel.countDocuments();
    const pendingReports = await ReportModel.countDocuments({ status: 'pending' });

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalJobSeekers,
        totalEmployers,
        totalJobs,
        activeJobs,
        totalApplications,
        pendingReports
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all users (Job seekers & Employers)
// @route   GET /api/admin/users
// @access  Private (Admin)
export const getAllUsers = async (req, res) => {
  try {
    const users = await UserModel.find().sort({ createdAt: -1 });
    const safeUsers = users.map(u => {
      const { password, ...safe } = u._doc || u;
      return safe;
    });
    res.json({ success: true, count: safeUsers.length, users: safeUsers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Toggle verified employer badge
// @route   PUT /api/admin/users/:id/verify
// @access  Private (Admin)
export const toggleVerifyUser = async (req, res) => {
  try {
    const user = await UserModel.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const updatedUser = await UserModel.findByIdAndUpdate(
      req.params.id,
      { isVerified: !user.isVerified },
      { new: true }
    );

    // Also update all jobs by this employer to reflect verified badge
    const jobs = await JobModel.find({ employerId: user._id });
    for (const j of jobs) {
      await JobModel.findByIdAndUpdate(j._id, { isVerifiedEmployer: updatedUser.isVerified });
    }

    res.json({ success: true, user: updatedUser });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a user
// @route   DELETE /api/admin/users/:id
// @access  Private (Admin)
export const deleteUser = async (req, res) => {
  try {
    await UserModel.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'User removed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all reported jobs
// @route   GET /api/admin/reports
// @access  Private (Admin)
export const getReportedJobs = async (req, res) => {
  try {
    const reports = await ReportModel.find().sort({ createdAt: -1 });
    res.json({ success: true, count: reports.length, reports });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update report status or take action
// @route   PUT /api/admin/reports/:id
// @access  Private (Admin)
export const resolveReport = async (req, res) => {
  try {
    const { status, action } = req.body;
    const report = await ReportModel.findById(req.params.id);
    if (!report) {
      return res.status(404).json({ success: false, message: 'Report not found' });
    }

    if (action === 'delete_job') {
      await JobModel.findByIdAndDelete(report.jobId);
    }

    const updated = await ReportModel.findByIdAndUpdate(
      req.params.id,
      { status: status || 'resolved' },
      { new: true }
    );

    res.json({ success: true, report: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
