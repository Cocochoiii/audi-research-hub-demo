import { Request, Response, NextFunction } from 'express';
import { body, param, query, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { db } from '../models/database';
import type { AuthRequest, TokenPayload, UserRole } from '../types';

const JWT_SECRET = process.env.JWT_SECRET || 'air-research-hub-super-secret-key-2024-enterprise';

// JWT Authentication
export const authenticate = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'No token provided' });
    }
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET) as TokenPayload;
    const user = db.users.find(u => u.id === decoded.userId && u.isActive);
    if (!user) {
      return res.status(401).json({ success: false, message: 'User not found' });
    }
    req.user = { id: user.id, email: user.email, name: user.name, role: user.role, department: user.department, title: user.title, avatar: user.avatar };
    next();
  } catch (error: any) {
    return res.status(401).json({ success: false, message: 'Invalid token' });
  }
};

// Role Authorization
export const authorize = (...roles: UserRole[]) => (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user) return res.status(401).json({ success: false, message: 'Unauthorized' });
  if (!roles.includes(req.user.role)) return res.status(403).json({ success: false, message: 'Forbidden' });
  next();
};

// Validation Middleware
export const validate = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: errors.array().map(e => e.msg).join(', ') });
  }
  next();
};

// Validators
export const validators = {
  login: [
    body('email').isEmail().withMessage('Valid email required'),
    body('password').notEmpty().withMessage('Password required')
  ],
  register: [
    body('email').isEmail().withMessage('Valid email required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('name').notEmpty().withMessage('Name required'),
  ],
  createStudy: [
    body('title').notEmpty().trim().withMessage('Title required'),
    body('description').notEmpty().trim().withMessage('Description required'),
    body('category').notEmpty().withMessage('Category required'),
  ],
  updateStudy: [
    body('title').optional().trim(),
    body('category').optional(),
  ],
  studyFilters: [
    query('page').optional().isInt({ min: 1 }).toInt(),
    query('limit').optional().isInt({ min: 1, max: 100 }).toInt(),
  ],
  idParam: [param('id').notEmpty().withMessage('ID required')],
};

// Error Handler
export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('Error:', err.message);
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';
  return res.status(statusCode).json({ success: false, message });
};

// Not Found Handler
export const notFoundHandler = (req: Request, res: Response) => {
  return res.status(404).json({ success: false, message: `Route ${req.method} ${req.path} not found` });
};

// Request Logger
export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.path}`);
  next();
};
