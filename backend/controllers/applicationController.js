import { ApplicationModel } from '../models/Application.js';
import { JobModel } from '../models/Job.js';

// @desc    Apply for a job
// @route   POST /api/applications
// @access  Private (Job Seeker)
export const applyForJob = async (req, res) => {
  try {
    const { jobId, fullName, phone, email, city, educationLevel, experienceYears, skills, message, resumeUrl, appliedWithoutCv } = req.body;

    const job = await JobModel.findById(jobId);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job vacancy not found' });
    }

    // Check if user already applied
    const existing = await ApplicationModel.findOne({
      jobId,
      applicantId: req.user._id
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'You have already applied for this job / آپ پہلے ہی اس ملازمت کے لیے درخواست دے چکے ہیں'
      });
    }

    const application = await ApplicationModel.create({
      jobId,
      jobTitle: job.title,
      company: job.company,
      applicantId: req.user._id,
      fullName: fullName || req.user.name,
      phone: phone || req.user.phone,
      email: email || req.user.email || '',
      city: city || req.user.city || '',
      educationLevel: educationLevel || req.user.educationLevel || 'No Formal Education',
      experienceYears: experienceYears || req.user.experienceYears || 'Fresh / No Experience',
      skills: Array.isArray(skills) ? skills : (req.user.skills || []),
      message: message || '',
      resumeUrl: resumeUrl || req.user.resumeUrl || '',
      appliedWithoutCv: appliedWithoutCv !== undefined ? appliedWithoutCv : !resumeUrl,
      status: 'applied'
    });

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully! / آپ کی درخواست کامیابی سے جمع ہو گئی ہے!',
      application
    });
  } catch (error) {
    console.error('Apply Job Error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get job seeker's own applications
// @route   GET /api/applications/my
// @access  Private (Job Seeker)
export const getMyApplications = async (req, res) => {
  try {
    const applications = await ApplicationModel.find({ applicantId: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, count: applications.length, applications });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all applications for employer's jobs
// @route   GET /api/applications/employer
// @access  Private (Employer)
export const getEmployerApplications = async (req, res) => {
  try {
    // Get all jobs by this employer
    const employerJobs = await JobModel.find({ employerId: req.user._id });
    const jobIds = employerJobs.map(j => String(j._id));

    // Find all applications where jobId is in employer's jobs
    const allApps = await ApplicationModel.find();
    const applications = allApps.filter(app => jobIds.includes(String(app.jobId)));

    res.json({ success: true, count: applications.length, applications });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update application status
// @route   PUT /api/applications/:id/status
// @access  Private (Employer or Admin)
export const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['applied', 'under_review', 'shortlisted', 'interview', 'accepted', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const application = await ApplicationModel.findById(req.params.id);
    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    const updatedApp = await ApplicationModel.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json({ success: true, application: updatedApp });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
