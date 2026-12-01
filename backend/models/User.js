import mongoose from 'mongoose';
import { fileDb, isUsingMockDb } from '../config/db.js';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, lowercase: true, trim: true, default: '' },
    phone: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ['jobseeker', 'employer', 'admin'],
      default: 'jobseeker'
    },
    city: { type: String, default: 'Islamabad' },
    educationLevel: {
      type: String,
      enum: [
        'No Formal Education',
        'Primary',
        'Middle',
        'Matric',
        'Intermediate',
        'Diploma',
        "Bachelor's",
        "Master's",
        'Other'
      ],
      default: 'No Formal Education'
    },
    skills: { type: [String], default: [] },
    preferredCategory: { type: String, default: '' },
    experienceYears: { type: String, default: 'Fresh / No Experience' },
    bio: { type: String, default: '' },
    resumeUrl: { type: String, default: '' },
    companyName: { type: String, default: '' },
    companyDescription: { type: String, default: '' },
    companyWebsite: { type: String, default: '' },
    companyAddress: { type: String, default: '' },
    isVerified: { type: Boolean, default: false },
    whatsappNumber: { type: String, default: '' },
  },
  { timestamps: true }
);

const MongoUser = mongoose.model('User', userSchema);

export const UserModel = {
  find: (q) => isUsingMockDb ? fileDb.getCollection('users').find(q) : MongoUser.find(q),
  findById: (id) => isUsingMockDb ? fileDb.getCollection('users').findById(id) : MongoUser.findById(id),
  findOne: (q) => isUsingMockDb ? fileDb.getCollection('users').findOne(q) : MongoUser.findOne(q),
  create: (doc) => isUsingMockDb ? fileDb.getCollection('users').create(doc) : MongoUser.create(doc),
  findByIdAndUpdate: (id, u, o) => isUsingMockDb ? fileDb.getCollection('users').findByIdAndUpdate(id, u, o) : MongoUser.findByIdAndUpdate(id, u, { new: true, ...o }),
  findByIdAndDelete: (id) => isUsingMockDb ? fileDb.getCollection('users').findByIdAndDelete(id) : MongoUser.findByIdAndDelete(id),
  countDocuments: (q) => isUsingMockDb ? fileDb.getCollection('users').countDocuments(q) : MongoUser.countDocuments(q),
  deleteMany: (q) => isUsingMockDb ? fileDb.getCollection('users').deleteMany(q) : MongoUser.deleteMany(q)
};
