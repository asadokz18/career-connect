import { JobModel } from '../models/Job.js';
import { ReportModel } from '../models/Report.js';

// @desc    Get all active jobs with advanced multi-criteria filters
// @route   GET /api/jobs
// @access  Public
export const getJobs = async (req, res) => {
  try {
    const {
      search,
      city,
      province,
      categoryGroup,
      category,
      educationLevel,
      jobType,
      experience,
      minSalary,
      maxSalary,
      noCvRequired,
      sort
    } = req.query;

    let query = { status: 'active' };

    // Search keyword in title, company, skills, or description
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [
        { title: regex },
        { company: regex },
        { category: regex },
        { city: regex },
        { description: regex }
      ];
    }

    if (city && city !== 'All' && city !== 'تمام شہر') {
      query.city = city;
    }

    if (province && province !== 'All' && province !== 'تمام صوبے') {
      query.province = province;
    }

    if (categoryGroup && categoryGroup !== 'All') {
      query.categoryGroup = categoryGroup;
    }

    if (category && category !== 'All' && category !== 'تمام شعبے') {
      query.category = category;
    }

    // Special Education Filter
    if (educationLevel && educationLevel !== 'Any Education Level' && educationLevel !== 'All' && educationLevel !== 'کسی بھی تعلیم کے لیے') {
      if (educationLevel === 'No Formal Education Required' || educationLevel === 'بغیر تعلیم کے') {
        query.educationLevel = { $in: ['No Formal Education Required', 'Any Education Level'] };
      } else {
        query.educationLevel = { $in: [educationLevel, 'Any Education Level', 'No Formal Education Required'] };
      }
    }

    if (jobType && jobType !== 'All') {
      query.jobType = jobType;
    }

    if (experience && experience !== 'All') {
      query.experience = experience;
    }

    if (noCvRequired === 'true') {
      query.noCvRequired = true;
    }

    if (minSalary && !isNaN(minSalary)) {
      query.salaryMax = { $gte: Number(minSalary) };
    }

    if (maxSalary && !isNaN(maxSalary)) {
      query.salaryMin = { $lte: Number(maxSalary) };
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'salary_high') {
      sortOption = { salaryMax: -1 };
    } else if (sort === 'oldest') {
      sortOption = { createdAt: 1 };
    }

    const jobs = await JobModel.find(query).sort(sortOption);

    res.json({
      success: true,
      count: jobs.length,
      jobs
    });
  } catch (error) {
    console.error('Get Jobs Error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single job by ID
// @route   GET /api/jobs/:id
// @access  Public
export const getJobById = async (req, res) => {
  try {
    const job = await JobModel.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job vacancy not found' });
    }
    res.json({ success: true, job });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create new job post
// @route   POST /api/jobs
// @access  Private (Employer or Admin)
export const createJob = async (req, res) => {
  try {
    const {
      title,
      titleUrdu,
      company,
      categoryGroup,
      category,
      categoryUrdu,
      educationLevel,
      educationMandatory = false,
      city,
      province = 'Punjab',
      address,
      jobType = 'Full-time',
      salaryMin = 0,
      salaryMax = 0,
      salaryPeriod = 'month',
      isSalaryNegotiable = false,
      experience = 'Fresh / No Experience',
      description,
      descriptionUrdu,
      requirements = [],
      skills = [],
      noCvRequired = true,
      whatsappContact,
      phoneContact,
      emailContact
    } = req.body;

    if (!title || !company || !category || !city || !description) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields (title, company, category, city, description)'
      });
    }

    const newJob = await JobModel.create({
      title: title.trim(),
      titleUrdu: titleUrdu || '',
      company: company.trim(),
      employerId: req.user._id,
      categoryGroup: categoryGroup || 'No Education',
      category: category.trim(),
      categoryUrdu: categoryUrdu || '',
      educationLevel: educationLevel || 'No Formal Education Required',
      educationMandatory: Boolean(educationMandatory),
      city: city.trim(),
      province,
      address: address || '',
      jobType,
      salaryMin: Number(salaryMin) || 0,
      salaryMax: Number(salaryMax) || 0,
      salaryPeriod,
      isSalaryNegotiable: Boolean(isSalaryNegotiable),
      experience,
      description,
      descriptionUrdu: descriptionUrdu || '',
      requirements: Array.isArray(requirements) ? requirements : [requirements],
      skills: Array.isArray(skills) ? skills : [skills],
      noCvRequired: Boolean(noCvRequired),
      whatsappContact: whatsappContact || req.user.whatsappNumber || req.user.phone,
      phoneContact: phoneContact || req.user.phone,
      emailContact: emailContact || req.user.email || '',
      isVerifiedEmployer: Boolean(req.user.isVerified),
      status: 'active'
    });

    res.status(201).json({ success: true, job: newJob });
  } catch (error) {
    console.error('Create Job Error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update job post
// @route   PUT /api/jobs/:id
// @access  Private (Employer owner or Admin)
export const updateJob = async (req, res) => {
  try {
    const job = await JobModel.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    if (req.user.role !== 'admin' && String(job.employerId) !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: 'Not authorized to edit this job' });
    }

    const updatedJob = await JobModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, job: updatedJob });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete job post
// @route   DELETE /api/jobs/:id
// @access  Private (Employer owner or Admin)
export const deleteJob = async (req, res) => {
  try {
    const job = await JobModel.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    if (req.user.role !== 'admin' && String(job.employerId) !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this job' });
    }

    await JobModel.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Job post deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Report suspicious job
// @route   POST /api/jobs/:id/report
// @access  Public
export const reportJob = async (req, res) => {
  try {
    const { reason, details, reporterPhone, reportedBy } = req.body;
    const job = await JobModel.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    const report = await ReportModel.create({
      jobId: job._id,
      jobTitle: job.title,
      reportedBy: reportedBy || 'Anonymous Candidate',
      reporterPhone: reporterPhone || '',
      reason: reason || 'Asking for upfront money / Registration fee',
      details: details || '',
      status: 'pending'
    });

    // Increment report count on job
    await JobModel.findByIdAndUpdate(job._id, {
      reportCount: (job.reportCount || 0) + 1
    });

    res.status(201).json({
      success: true,
      message: 'Report submitted. Our moderation team will investigate this advertisement immediately.',
      report
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
