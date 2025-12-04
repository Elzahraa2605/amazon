import AmzUser from '../models/user.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Register a new user
export const register = async (req, res) => {
  try {
    const { email, fname, lname, password, phone } = req.body;
    console.log(req.body);

    // Validate required fields
    if (!email || !fname || !password) {
      return res.status(400).json({ message: 'Email, first name, and password are required' });
    }

    // Check if user already exists
    const existingUser = await AmzUser.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await AmzUser.create({
      email,
      fname,
      lname,
      password_hash: hashedPassword,
      phone,
      is_active: true,
      is_verified: false
    });

    res.status(201).json({
      message: 'User registered successfully',
      user: { user_id: user.user_id, email: user.email, fname: user.fname }
    });
  } catch (error) {
    res.status(500).json({ message: 'Registration failed', error: error.message });
  }
};

// Login user
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate required fields
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Find user
    const user = await AmzUser.findOne({ where: { email } });
    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { user_id: user.user_id, email: user.email },
      process.env.JWT_SECRET || 'your_secret_key',
      { expiresIn: '24h' }
    );

    res.status(200).json({
      message: 'Login successful',
      token,
      user: { user_id: user.user_id, email: user.email, fname: user.fname }
    });
  } catch (error) {
    res.status(500).json({ message: 'Login failed', error: error.message });
  }
};

// Logout (optional - mainly for client-side)
export const logout = (req, res) => {
  res.status(200).json({ message: 'Logged out successfully' });
};
