import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { createUser, getUserByEmail, getUserById } from './database';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export interface User {
  id: number;
  username: string;
  email: string;
  full_name?: string;
}

export interface AuthResult {
  user: User;
  token: string;
}

export async function hashPassword(password: string): Promise<string> {
  const saltRounds = 12;
  return bcrypt.hash(password, saltRounds);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function generateToken(user: User): string {
  return jwt.sign(
    {
      userId: user.id,
      username: user.username,
      email: user.email
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

export function verifyToken(token: string): { userId: number; username: string; email: string } | null {
  try {
    return jwt.verify(token, JWT_SECRET) as { userId: number; username: string; email: string };
  } catch (error) {
    return null;
  }
}

export async function registerUser(username: string, email: string, password: string, fullName?: string): Promise<AuthResult> {
  // Check if user already exists
  const existingUser = await getUserByEmail(email);
  if (existingUser) {
    throw new Error('User with this email already exists');
  }

  // Hash password
  const passwordHash = await hashPassword(password);

  // Create user
  const user = await createUser(username, email, passwordHash, fullName);

  // Generate token
  const token = generateToken(user);

  return { user, token };
}

export async function authenticateUser(email: string, password: string): Promise<AuthResult> {
  // Get user by email
  const user = await getUserByEmail(email);
  if (!user) {
    throw new Error('Invalid credentials');
  }

  // Verify password
  const isValidPassword = await verifyPassword(password, user.password_hash);
  if (!isValidPassword) {
    throw new Error('Invalid credentials');
  }

  // Generate token
  const token = generateToken({
    id: user.id,
    username: user.username,
    email: user.email,
    full_name: user.full_name
  });

  return {
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      full_name: user.full_name
    },
    token
  };
}

export async function getUserFromToken(token: string): Promise<User | null> {
  const payload = verifyToken(token);
  if (!payload) {
    return null;
  }

  return getUserById(payload.userId);
}