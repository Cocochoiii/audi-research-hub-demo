import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../models/database';
import type { User, UserPublic, TokenPayload, AuthTokens } from '../types';

const JWT_SECRET = process.env.JWT_SECRET || 'air-research-hub-super-secret-key-2024-enterprise';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'air-research-hub-refresh-secret-key-2024-enterprise';

export class AuthService {
  static async login(email: string, password: string): Promise<{ user: UserPublic; tokens: AuthTokens }> {
    console.log(`Login attempt for: ${email}`);
    
    const user = db.users.find(u => u.email === email && u.isActive);
    if (!user) {
      console.log(`User not found: ${email}`);
      throw new Error('Invalid email or password');
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) {
      console.log(`Invalid password for: ${email}`);
      throw new Error('Invalid email or password');
    }

    console.log(`Login successful for: ${email}`);
    const tokens = this.generateTokens(user);
    db.refreshTokens.set(tokens.refreshToken, { userId: user.id, expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) });

    return {
      user: { id: user.id, email: user.email, name: user.name, role: user.role, department: user.department, title: user.title, avatar: user.avatar },
      tokens,
    };
  }

  static async register(email: string, password: string, name: string, department?: string): Promise<{ user: UserPublic; tokens: AuthTokens }> {
    if (db.users.find(u => u.email === email)) {
      throw new Error('Email already registered');
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user: User = {
      id: `user-${Date.now()}`,
      email,
      name,
      passwordHash,
      role: 'viewer',
      department: department || 'General',
      title: 'Member',
      avatar: null,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    db.users.push(user);
    const tokens = this.generateTokens(user);
    db.refreshTokens.set(tokens.refreshToken, { userId: user.id, expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) });

    return {
      user: { id: user.id, email: user.email, name: user.name, role: user.role, department: user.department, title: user.title, avatar: user.avatar },
      tokens,
    };
  }

  static async refreshToken(refreshToken: string): Promise<AuthTokens> {
    const tokenData = db.refreshTokens.get(refreshToken);
    if (!tokenData || tokenData.expiresAt < new Date()) {
      db.refreshTokens.delete(refreshToken);
      throw new Error('Invalid or expired refresh token');
    }

    const user = db.users.find(u => u.id === tokenData.userId && u.isActive);
    if (!user) throw new Error('User not found');

    db.refreshTokens.delete(refreshToken);
    const tokens = this.generateTokens(user);
    db.refreshTokens.set(tokens.refreshToken, { userId: user.id, expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) });

    return tokens;
  }

  static logout(refreshToken: string): void {
    db.refreshTokens.delete(refreshToken);
  }

  static getProfile(userId: string): UserPublic {
    const user = db.users.find(u => u.id === userId);
    if (!user) throw new Error('User not found');
    return { id: user.id, email: user.email, name: user.name, role: user.role, department: user.department, title: user.title, avatar: user.avatar };
  }

  static updateProfile(userId: string, updates: Partial<Pick<User, 'name' | 'department' | 'title' | 'avatar'>>): UserPublic {
    const user = db.users.find(u => u.id === userId);
    if (!user) throw new Error('User not found');

    if (updates.name) user.name = updates.name;
    if (updates.department) user.department = updates.department;
    if (updates.title) user.title = updates.title;
    if (updates.avatar !== undefined) user.avatar = updates.avatar;
    user.updatedAt = new Date();

    return { id: user.id, email: user.email, name: user.name, role: user.role, department: user.department, title: user.title, avatar: user.avatar };
  }

  static async changePassword(userId: string, currentPassword: string, newPassword: string): Promise<void> {
    const user = db.users.find(u => u.id === userId);
    if (!user) throw new Error('User not found');

    const isValid = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!isValid) throw new Error('Current password is incorrect');

    user.passwordHash = await bcrypt.hash(newPassword, 10);
    user.updatedAt = new Date();
  }

  private static generateTokens(user: User): AuthTokens {
    const payload: TokenPayload = { userId: user.id, email: user.email, role: user.role };
    const accessToken = jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' });
    const refreshToken = jwt.sign(payload, JWT_REFRESH_SECRET, { expiresIn: '7d' });
    return { accessToken, refreshToken, expiresIn: 86400 };
  }
}
