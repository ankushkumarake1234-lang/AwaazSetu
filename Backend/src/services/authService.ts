import { User, IUser } from '../models/User';
import bcrypt from 'bcrypt';
import { AuthenticationError, ValidationError } from '../utils/errors';
import { generateToken } from '../utils/jwt';

export const registerUser = async (data: Partial<IUser> & { password?: string }) => {
  const { name, email, password, role, preferredLanguage, targetLanguage, teacherId, schoolId } = data as any;
  
  if (!name || !name.trim()) {
    throw new ValidationError('Name is required');
  }

  if (!email || !email.trim()) {
    throw new ValidationError('Email is required');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    throw new ValidationError('Please provide a valid email address');
  }

  if (!password || password.length < 6) {
    throw new ValidationError('Password is required and must be at least 6 characters long');
  }

  const normalizedEmail = email.toLowerCase().trim();
  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    throw new ValidationError('An account with this email already exists');
  }

  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(password, salt);

  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    passwordHash,
    role: role || 'teacher',
    preferredLanguage: preferredLanguage || 'hi',
    targetLanguage: targetLanguage || 'sat',
    teacherId: teacherId || undefined,
    schoolId: schoolId || undefined,
  });

  const token = generateToken(user.id);

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      preferredLanguage: user.preferredLanguage,
      targetLanguage: user.targetLanguage,
      teacherId: user.teacherId,
      schoolId: user.schoolId,
      createdAt: user.createdAt,
    },
    token,
  };
};

export const loginUser = async (email: string, password: string) => {
  if (!email || !email.trim()) {
    throw new ValidationError('Email is required');
  }

  if (!password) {
    throw new ValidationError('Password is required');
  }

  const normalizedEmail = email.toLowerCase().trim();
  const user = await User.findOne({ email: normalizedEmail });
  if (!user) {
    throw new AuthenticationError('Invalid email or password');
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    throw new AuthenticationError('Invalid email or password');
  }

  const token = generateToken(user.id);

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      preferredLanguage: user.preferredLanguage,
      targetLanguage: user.targetLanguage,
      teacherId: user.teacherId,
      schoolId: user.schoolId,
      createdAt: user.createdAt,
    },
    token,
  };
};

export const getUserById = async (id: string) => {
  const user = await User.findById(id).select('-passwordHash');
  if (!user) {
    throw new AuthenticationError('User not found');
  }
  return user;
};
