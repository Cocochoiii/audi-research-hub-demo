import { Response, NextFunction } from 'express';
import { AuthService } from '../services';
import type { AuthRequest } from '../types';

export class AuthController {
  static async login(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;
      console.log(`AuthController.login called with email: ${email}`);
      
      const result = await AuthService.login(email, password);
      
      console.log(`Login successful, returning tokens`);
      return res.json({ success: true, data: result, message: 'Login successful' });
    } catch (error: any) {
      console.error(`Login error: ${error.message}`);
      return res.status(401).json({ success: false, message: error.message || 'Login failed' });
    }
  }

  static async register(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { email, password, name, department } = req.body;
      const result = await AuthService.register(email, password, name, department);
      return res.status(201).json({ success: true, data: result, message: 'Registration successful' });
    } catch (error: any) {
      return res.status(400).json({ success: false, message: error.message || 'Registration failed' });
    }
  }

  static async refreshToken(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { refreshToken } = req.body;
      if (!refreshToken) {
        return res.status(400).json({ success: false, message: 'Refresh token required' });
      }
      const tokens = await AuthService.refreshToken(refreshToken);
      return res.json({ success: true, data: tokens });
    } catch (error: any) {
      return res.status(401).json({ success: false, message: error.message || 'Token refresh failed' });
    }
  }

  static logout(req: AuthRequest, res: Response) {
    const { refreshToken } = req.body;
    if (refreshToken) AuthService.logout(refreshToken);
    return res.json({ success: true, message: 'Logged out successfully' });
  }

  static getProfile(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        return res.status(401).json({ success: false, message: 'Unauthorized' });
      }
      const profile = AuthService.getProfile(req.user.id);
      return res.json({ success: true, data: profile });
    } catch (error: any) {
      return res.status(404).json({ success: false, message: error.message || 'Profile not found' });
    }
  }

  static updateProfile(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        return res.status(401).json({ success: false, message: 'Unauthorized' });
      }
      const profile = AuthService.updateProfile(req.user.id, req.body);
      return res.json({ success: true, data: profile, message: 'Profile updated' });
    } catch (error: any) {
      return res.status(400).json({ success: false, message: error.message || 'Update failed' });
    }
  }

  static async changePassword(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        return res.status(401).json({ success: false, message: 'Unauthorized' });
      }
      const { currentPassword, newPassword } = req.body;
      await AuthService.changePassword(req.user.id, currentPassword, newPassword);
      return res.json({ success: true, message: 'Password changed successfully' });
    } catch (error: any) {
      return res.status(400).json({ success: false, message: error.message || 'Password change failed' });
    }
  }
}
