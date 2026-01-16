import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';
import User from '../models/user.js';

const router = express.Router();

// CORRECTED: Reference variables by their names, not their values
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER, // Will read sandunitharushika15@gmail.com from .env
    pass: process.env.EMAIL_PASS, // Will read oqzo gdzo hnlv qxzv from .env
  },
});

// SIGNUP ROUTE
router.post('/signup', async (req, res) => {
  const { email, name, contact, password, adminCode } = req.body;
  try {
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: 'User already exists' });

    let role = 'user';
    if (adminCode === process.env.ADMIN_SECRET_KEY) {
      role = 'admin';
    }

    user = new User({ email, name, contact, password, role });
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);
    await user.save();

    res.json({ msg: `Successfully registered as ${role}` });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// LOGIN ROUTE
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    let user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: 'Invalid Credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid Credentials' });

    const payload = { user: { id: user.id, role: user.role } };
    jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' }, (err, token) => {
      if (err) throw err;
      res.json({ token, role: user.role });
    });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// 1. SEND OTP
router.post('/forgot-password', async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ msg: 'User not found' });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.resetOtp = otp;
    await user.save();

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'HotGrill Password Reset OTP',
      text: `Your OTP for password reset is: ${otp}. It will expire soon.`,
    };

    await transporter.sendMail(mailOptions);
    res.json({ msg: 'OTP sent to your email.' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// 2. VERIFY OTP
router.post('/verify-otp', async (req, res) => {
  const { email, otp } = req.body;
  try {
    const user = await User.findOne({ email, resetOtp: otp });
    if (!user) return res.status(400).json({ msg: 'Invalid or expired OTP' });

    user.resetOtp = undefined;
    await user.save();

    res.json({ msg: 'OTP Verified' });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// 3. RESET PASSWORD
router.post('/reset-password', async (req, res) => {
  const { email, newPassword } = req.body;
  try {
    let user = await User.findOne({ email });
    if (!user) return res.status(404).json({ msg: 'User not found' });

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    res.json({ msg: 'Password updated successfully!' });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

export default router;