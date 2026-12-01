import mongoose from 'mongoose';
import { fileDb, isUsingMockDb } from '../config/db.js';

const reportSchema = new mongoose.Schema(
  {
    jobId: { type: String, required: true },
    jobTitle: { type: String, default: '' },
    reportedBy: { type: String, default: 'Anonymous' },
    reporterPhone: { type: String, default: '' },
    reason: {
      type: String,
      enum: [
        'Asking for upfront money / Registration fee',
        'Fake or misleading job details',
        'Inappropriate or offensive behavior',
        'Company does not exist',
        'Duplicate / Spam listing',
        'Other'
      ],
      required: true
    },
    details: { type: String, default: '' },
    status: {
      type: String,
      enum: ['pending', 'investigated', 'action_taken', 'dismissed', 'resolved'],
      default: 'pending'
    }
  },
  { timestamps: true }
);

const MongoReport = mongoose.model('Report', reportSchema);

export const ReportModel = {
  find: (q) => isUsingMockDb ? fileDb.getCollection('reports').find(q) : MongoReport.find(q),
  findById: (id) => isUsingMockDb ? fileDb.getCollection('reports').findById(id) : MongoReport.findById(id),
  findOne: (q) => isUsingMockDb ? fileDb.getCollection('reports').findOne(q) : MongoReport.findOne(q),
  create: (doc) => isUsingMockDb ? fileDb.getCollection('reports').create(doc) : MongoReport.create(doc),
  findByIdAndUpdate: (id, u, o) => isUsingMockDb ? fileDb.getCollection('reports').findByIdAndUpdate(id, u, o) : MongoReport.findByIdAndUpdate(id, u, { new: true, ...o }),
  findByIdAndDelete: (id) => isUsingMockDb ? fileDb.getCollection('reports').findByIdAndDelete(id) : MongoReport.findByIdAndDelete(id),
  countDocuments: (q) => isUsingMockDb ? fileDb.getCollection('reports').countDocuments(q) : MongoReport.countDocuments(q)
};
