import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserModel } from '../models/User.js';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'careerconnect_super_secret_jwt_key_pakistan_2026', {
    expiresIn: '30d'
  });
};

// @desc    Register a new user (Job Seeker or Employer)
// @route   POST /api/auth/register
// @access  Public
export const register = async (req, res) => {
  try {
    const {
      name,
      phone,
      email,
      password,
      role = 'jobseeker',
      city,
      educationLevel,
      skills,
      preferredCategory,
      companyName,
      companyDescription,
      companyWebsite,
      companyAddress,
      whatsappNumber
    } = req.body;

    if (!name || !phone || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, phone number, and password are required'
      });
    }

    const cleanPhone = phone.trim().replace(/[\s-]/g, '');

    const existingUser = await UserModel.findOne({ phone: cleanPhone });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'A user with this mobile number already exists / اس فون نمبر سے پہلے ہی اکاؤنٹ موجود ہے'
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await UserModel.create({
      name: name.trim(),
      phone: cleanPhone,
      email: email ? email.trim() : '',
      password: hashedPassword,
      role,
      city: city || 'Islamabad',
      educationLevel: educationLevel || 'No Formal Education',
      skills: Array.isArray(skills) ? skills : (skills ? skills.split(',').map(s => s.trim()) : []),
      preferredCategory: preferredCategory || '',
      companyName: companyName || '',
      companyDescription: companyDescription || '',
      companyWebsite: companyWebsite || '',
      companyAddress: companyAddress || '',
      whatsappNumber: whatsappNumber || cleanPhone,
      isVerified: role === 'jobseeker' ? true : false // employers get verified badge by admin
    });

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      token,
      user: {
        _id: user._id,
        name: user.name,
        phone: user.phone,
        email: user.email,
        role: user.role,
        city: user.city,
        educationLevel: user.educationLevel,
        skills: user.skills,
        preferredCategory: user.preferredCategory,
        companyName: user.companyName,
        isVerified: user.isVerified
      }
    });
  } catch (error) {
    console.error('Registration Error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Login user with phone or email & password
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide mobile number (or email) and password'
      });
    }

    const rawIdentifier = identifier.trim().replace(/^[`"']+|[`"']+$/g, '');
    const cleanIdentifier = rawIdentifier.replace(/[\s-`]/g, '');

    // Search by phone or email
    let user = await UserModel.findOne({ phone: cleanIdentifier });
    if (!user && rawIdentifier.includes('@')) {
      user = await UserModel.findOne({ email: rawIdentifier.toLowerCase() });
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid mobile number or password / موبائل نمبر یا پاس ورڈ غلط ہے'
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid mobile number or password / موبائل نمبر یا پاس ورڈ غلط ہے'
      });
    }

    const token = generateToken(user._id);

    res.json({
      success: true,
      token,
      user: {
        _id: user._id,
        name: user.name,
        phone: user.phone,
        email: user.email,
        role: user.role,
        city: user.city,
        educationLevel: user.educationLevel,
        skills: user.skills,
        preferredCategory: user.preferredCategory,
        companyName: user.companyName,
        companyDescription: user.companyDescription,
        companyAddress: user.companyAddress,
        isVerified: user.isVerified,
        resumeUrl: user.resumeUrl,
        whatsappNumber: user.whatsappNumber
      }
    });
  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req, res) => {
  try {
    const user = await UserModel.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    const { password, ...safeUser } = user._doc || user;
    res.json({ success: true, user: safeUser });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
export const updateProfile = async (req, res) => {
  try {
    const fieldsToUpdate = { ...req.body };
    delete fieldsToUpdate.password;
    delete fieldsToUpdate.role; // Prevent self-elevation to admin

    const updatedUser = await UserModel.findByIdAndUpdate(
      req.user._id,
      fieldsToUpdate,
      { new: true }
    );

    const { password, ...safeUser } = updatedUser._doc || updatedUser;
    res.json({ success: true, user: safeUser });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
