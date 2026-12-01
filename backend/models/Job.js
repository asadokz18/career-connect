import mongoose from 'mongoose';
import { fileDb, isUsingMockDb } from '../config/db.js';

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    titleUrdu: { type: String, default: '' },
    company: { type: String, required: true, trim: true },
    employerId: { type: String, required: true },
    categoryGroup: {
      type: String,
      enum: ['No Education', 'Matric & Middle', 'Intermediate & Diploma', 'Graduate & Professional'],
      required: true
    },
    category: { type: String, required: true },
    categoryUrdu: { type: String, default: '' },
    educationLevel: {
      type: String,
      enum: [
        'No Formal Education Required',
        'Primary',
        'Middle',
        'Matric',
        'Intermediate',
        'Diploma',
        "Bachelor's",
        "Master's",
        'Any Education Level'
      ],
      default: 'No Formal Education Required'
    },
    educationMandatory: { type: Boolean, default: false },
    city: { type: String, required: true },
    province: { type: String, default: 'Punjab' },
    address: { type: String, default: '' },
    jobType: {
      type: String,
      enum: ['Full-time', 'Part-time', 'Daily Wage (دہاڑی)', 'Contract', 'Shift-based'],
      default: 'Full-time'
    },
    salaryMin: { type: Number, default: 0 },
    salaryMax: { type: Number, default: 0 },
    salaryPeriod: { type: String, enum: ['month', 'day', 'week'], default: 'month' },
    isSalaryNegotiable: { type: Boolean, default: false },
    experience: {
      type: String,
      enum: ['Fresh / No Experience', 'Less than 1 year', '1-2 years', '3-5 years', '5+ years'],
      default: 'Fresh / No Experience'
    },
    description: { type: String, required: true },
    descriptionUrdu: { type: String, default: '' },
    requirements: { type: [String], default: [] },
    skills: { type: [String], default: [] },
    noCvRequired: { type: Boolean, default: true },
    whatsappContact: { type: String, default: '' },
    phoneContact: { type: String, default: '' },
    emailContact: { type: String, default: '' },
    isVerifiedEmployer: { type: Boolean, default: false },
    isFeatured: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ['active', 'pending', 'closed', 'rejected'],
      default: 'active'
    },
    reportCount: { type: Number, default: 0 }
  },
  { timestamps: true }
);

const MongoJob = mongoose.model('Job', jobSchema);

export const JobModel = {
  find: (q) => isUsingMockDb ? fileDb.getCollection('jobs').find(q) : MongoJob.find(q),
  findById: (id) => isUsingMockDb ? fileDb.getCollection('jobs').findById(id) : MongoJob.findById(id),
  findOne: (q) => isUsingMockDb ? fileDb.getCollection('jobs').findOne(q) : MongoJob.findOne(q),
  create: (doc) => isUsingMockDb ? fileDb.getCollection('jobs').create(doc) : MongoJob.create(doc),
  findByIdAndUpdate: (id, u, o) => isUsingMockDb ? fileDb.getCollection('jobs').findByIdAndUpdate(id, u, o) : MongoJob.findByIdAndUpdate(id, u, { new: true, ...o }),
  findByIdAndDelete: (id) => isUsingMockDb ? fileDb.getCollection('jobs').findByIdAndDelete(id) : MongoJob.findByIdAndDelete(id),
  countDocuments: (q) => isUsingMockDb ? fileDb.getCollection('jobs').countDocuments(q) : MongoJob.countDocuments(q),
  deleteMany: (q) => isUsingMockDb ? fileDb.getCollection('jobs').deleteMany(q) : MongoJob.deleteMany(q)
};
