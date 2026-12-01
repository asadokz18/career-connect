import mongoose from 'mongoose';
import { fileDb, isUsingMockDb } from '../config/db.js';

const applicationSchema = new mongoose.Schema(
  {
    jobId: { type: String, required: true },
    jobTitle: { type: String, default: '' },
    company: { type: String, default: '' },
    applicantId: { type: String, required: true },
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, default: '' },
    city: { type: String, default: '' },
    educationLevel: { type: String, default: 'No Formal Education' },
    experienceYears: { type: String, default: 'Fresh / No Experience' },
    skills: { type: [String], default: [] },
    message: { type: String, default: '' },
    resumeUrl: { type: String, default: '' },
    appliedWithoutCv: { type: Boolean, default: true },
    status: {
      type: String,
      enum: ['applied', 'under_review', 'shortlisted', 'interview', 'accepted', 'rejected'],
      default: 'applied'
    }
  },
  { timestamps: true }
);

const MongoApplication = mongoose.model('Application', applicationSchema);

export const ApplicationModel = {
  find: (q) => isUsingMockDb ? fileDb.getCollection('applications').find(q) : MongoApplication.find(q),
  findById: (id) => isUsingMockDb ? fileDb.getCollection('applications').findById(id) : MongoApplication.findById(id),
  findOne: (q) => isUsingMockDb ? fileDb.getCollection('applications').findOne(q) : MongoApplication.findOne(q),
  create: (doc) => isUsingMockDb ? fileDb.getCollection('applications').create(doc) : MongoApplication.create(doc),
  findByIdAndUpdate: (id, u, o) => isUsingMockDb ? fileDb.getCollection('applications').findByIdAndUpdate(id, u, o) : MongoApplication.findByIdAndUpdate(id, u, { new: true, ...o }),
  findByIdAndDelete: (id) => isUsingMockDb ? fileDb.getCollection('applications').findByIdAndDelete(id) : MongoApplication.findByIdAndDelete(id),
  countDocuments: (q) => isUsingMockDb ? fileDb.getCollection('applications').countDocuments(q) : MongoApplication.countDocuments(q),
  deleteMany: (q) => isUsingMockDb ? fileDb.getCollection('applications').deleteMany(q) : MongoApplication.deleteMany(q)
};
