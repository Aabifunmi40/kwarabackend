import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';

export const register = async (req, res) => {
  const key = process.env.ADMIN_SETUP_KEY;
  if (!key || req.headers['x-setup-key'] !== key) {
    return res.status(403).json({ message: 'Not allowed' });
  }

  // Only the very first admin can be created
  if (await Admin.exists({})) {
    return res.status(403).json({ message: 'Admin setup is closed' });
  }

  const { email, password } = req.body ?? {};
  if (typeof email !== 'string' || typeof password !== 'string' || password.length < 8) {
    return res.status(400).json({ message: 'Email and a password of at least 8 characters are required' });
  }

  const cleanEmail = email.toLowerCase().trim();
  await Admin.create({ email: cleanEmail, password: await bcrypt.hash(password, 12) });
  res.status(201).json({ message: 'Admin created' });
};

export const login = async (req, res) => {
  const { email, password } = req.body ?? {};
  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const admin = await Admin.findOne({ email: email.toLowerCase().trim() });
  if (!admin || !(await bcrypt.compare(password, admin.password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
  res.json({ token });
};