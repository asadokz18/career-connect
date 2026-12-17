import express from 'express';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import os from 'os';
import path from 'path';
import { randomUUID } from 'crypto';
import { unlink } from 'fs/promises';

const upload = multer({
  storage: multer.diskStorage({
    destination: os.tmpdir(),
    filename(req, file, callback) {
      callback(null, `resume-${randomUUID()}${path.extname(file.originalname).toLowerCase()}`);
    }
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter(req, file, cb) {
    const allowedTypes = new Map([
      ['.pdf', ['application/pdf']],
      ['.doc', ['application/msword', 'application/octet-stream']],
      ['.docx', ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/octet-stream']],
      ['.png', ['image/png']],
      ['.jpg', ['image/jpeg']],
      ['.jpeg', ['image/jpeg']]
    ]);
    const extension = path.extname(file.originalname).toLowerCase();
    if (allowedTypes.get(extension)?.includes(file.mimetype)) return cb(null, true);
    cb(new Error('Only PDF, DOC, DOCX, PNG, and JPG files are allowed'));
  }
});

const router = express.Router();

router.post('/', upload.single('file'), async (req, res, next) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }

  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    return res.status(503).json({ success: false, message: 'File uploads are not configured. Set the Cloudinary environment variables.' });
  }

  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET
  });

  try {
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: process.env.CLOUDINARY_FOLDER || 'careerconnect',
      resource_type: 'raw'
    });
    res.json({ success: true, fileUrl: result.secure_url, filename: req.file.originalname });
  } catch (error) {
    next(error);
  } finally {
    await unlink(req.file.path).catch(() => {});
  }
});

export default router;
