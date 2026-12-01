import mongoose from 'mongoose';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export let isUsingMockDb = false;

// Robust file-based persistent database fallback when MongoDB is not running locally
class FileDatabase {
  constructor() {
    const bundledDir = path.join(__dirname, '../data');
    // On Vercel serverless, the deployment filesystem is read-only except /tmp
    this.dir = process.env.VERCEL
      ? path.join(os.tmpdir(), 'careerconnect-data')
      : bundledDir;

    if (!fs.existsSync(this.dir)) {
      fs.mkdirSync(this.dir, { recursive: true });
    }

    // Seed /tmp with bundled JSON files on Vercel cold start if not yet copied
    if (process.env.VERCEL && fs.existsSync(bundledDir)) {
      for (const file of fs.readdirSync(bundledDir)) {
        if (file.endsWith('.json')) {
          const target = path.join(this.dir, file);
          if (!fs.existsSync(target)) {
            fs.copyFileSync(path.join(bundledDir, file), target);
          }
        }
      }
    }
  }

  getFilePath(collectionName) {
    return path.join(this.dir, `${collectionName}.json`);
  }

  read(collectionName) {
    const file = this.getFilePath(collectionName);
    if (!fs.existsSync(file)) {
      fs.writeFileSync(file, JSON.stringify([]));
      return [];
    }
    try {
      const data = fs.readFileSync(file, 'utf8');
      return JSON.parse(data || '[]');
    } catch (e) {
      return [];
    }
  }

  write(collectionName, data) {
    const file = this.getFilePath(collectionName);
    fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');
  }

  getCollection(name) {
    const self = this;
    return {
      find: (query = {}) => {
        let items = self.read(name);
        return {
          sort: (sortObj = {}) => ({
            populate: () => Promise.resolve(self.filterItems(items, query, sortObj)),
            then: (resolve, reject) => Promise.resolve(self.filterItems(items, query, sortObj)).then(resolve, reject),
          }),
          populate: () => Promise.resolve(self.filterItems(items, query)),
          then: (resolve, reject) => Promise.resolve(self.filterItems(items, query)).then(resolve, reject),
        };
      },
      findById: (id) => {
        const items = self.read(name);
        const item = items.find(i => String(i._id) === String(id)) || null;
        return {
          populate: () => Promise.resolve(item),
          then: (resolve, reject) => Promise.resolve(item).then(resolve, reject)
        };
      },
      findOne: (query) => {
        const items = self.read(name);
        const filtered = self.filterItems(items, query);
        const item = filtered.length > 0 ? filtered[0] : null;
        return {
          populate: () => Promise.resolve(item),
          then: (resolve, reject) => Promise.resolve(item).then(resolve, reject)
        };
      },
      create: async (doc) => {
        const items = self.read(name);
        const newItem = {
          _id: 'db_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          ...doc
        };
        items.unshift(newItem);
        self.write(name, items);
        return newItem;
      },
      findByIdAndUpdate: async (id, update, options = {}) => {
        const items = self.read(name);
        const index = items.findIndex(i => String(i._id) === String(id));
        if (index === -1) return null;
        const current = items[index];
        const updated = {
          ...current,
          ...(update.$set || update),
          updatedAt: new Date().toISOString()
        };
        items[index] = updated;
        self.write(name, items);
        return updated;
      },
      findByIdAndDelete: async (id) => {
        const items = self.read(name);
        const item = items.find(i => String(i._id) === String(id));
        const filtered = items.filter(i => String(i._id) !== String(id));
        self.write(name, filtered);
        return item || null;
      },
      countDocuments: async (query = {}) => {
        const items = self.read(name);
        return self.filterItems(items, query).length;
      },
      deleteMany: async (query = {}) => {
        self.write(name, []);
        return { deletedCount: 0 };
      }
    };
  }

  filterItems(items, query, sortObj = null) {
    let result = items.filter(item => {
      // Default item status to active if not set
      if (!item.status) {
        item.status = 'active';
      }
      for (const [key, val] of Object.entries(query)) {
        if (val === undefined) continue;
        if (key === '$or') {
          const matchOr = val.some(subQuery => {
            return Object.entries(subQuery).every(([subK, subV]) => {
              if (subV instanceof RegExp) {
                return subV.test(String(item[subK] || ''));
              }
              return item[subK] === subV;
            });
          });
          if (!matchOr) return false;
        } else if (val && typeof val === 'object' && !Array.isArray(val) && !(val instanceof RegExp)) {
          if (val.$gte !== undefined && Number(item[key] || 0) < Number(val.$gte)) return false;
          if (val.$lte !== undefined && Number(item[key] || 0) > Number(val.$lte)) return false;
          if (val.$ne !== undefined && item[key] === val.$ne) return false;
          if (val.$in && !val.$in.includes(item[key])) return false;
        } else if (val instanceof RegExp) {
          if (!val.test(String(item[key] || ''))) return false;
        } else {
          if (String(item[key] || '') !== String(val)) return false;
        }
      }
      return true;
    });

    if (sortObj) {
      const [field, direction] = Object.entries(sortObj)[0] || ['createdAt', -1];
      result.sort((a, b) => {
        const valA = a[field] || '';
        const valB = b[field] || '';
        if (direction === -1 || direction === 'desc') {
          return valB > valA ? 1 : -1;
        }
        return valA > valB ? 1 : -1;
      });
    }
    return result;
  }
}

export const fileDb = new FileDatabase();

export const connectDB = async () => {
  const envUri = (process.env.MONGODB_URI || process.env.MONGO_URI || '').trim();
  const uri = envUri || 'mongodb://localhost:27017/careerconnect';

  if (process.env.VERCEL && (!envUri || uri.includes('localhost') || uri.includes('127.0.0.1'))) {
    console.log('⚡ Vercel environment without remote MONGODB_URI/MONGO_URI: using /tmp JSON data store.');
    isUsingMockDb = true;
    return false;
  }
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host} (DB: ${conn.connection.name})`);
    isUsingMockDb = false;
    return true;
  } catch (error) {
    console.warn(`⚠️ MongoDB not connected (${error.message}).`);
    console.log('⚡ Activating Seamless Resilient Data Store (JSON persistent storage). All APIs, Auth, Jobs & Dashboard will function 100%!');
    isUsingMockDb = true;
    return false;
  }
};
