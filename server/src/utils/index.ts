import winston from 'winston';
import { Response } from 'express';
import { config } from '../config';
import type { ApiResponse, PaginatedResponse } from '../types';

const logFormat = winston.format.combine(
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  winston.format.errors({ stack: true }),
  winston.format.printf(({ level, message, timestamp, stack }) => `${timestamp} [${level.toUpperCase()}]: ${stack || message}`)
);

export const logger = winston.createLogger({
  level: config.logging.level,
  format: logFormat,
  transports: [
    new winston.transports.Console({ format: winston.format.combine(winston.format.colorize(), logFormat) }),
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' }),
  ],
});

export class ApiResponseHelper {
  static success<T>(res: Response, data: T, message?: string, statusCode = 200): Response {
    const response: ApiResponse<T> = { success: true, data, message };
    return res.status(statusCode).json(response);
  }
  static created<T>(res: Response, data: T, message = 'Created successfully'): Response { return this.success(res, data, message, 201); }
  static paginated<T>(res: Response, data: T[], meta: PaginatedResponse<T>['meta']): Response {
    const response: PaginatedResponse<T> = { data, meta };
    return res.status(200).json({ success: true, ...response });
  }
  static error(res: Response, message: string, statusCode = 500, error?: any): Response {
    const response: ApiResponse = { success: false, message, error: config.env === 'development' ? error?.message : undefined };
    return res.status(statusCode).json(response);
  }
  static notFound(res: Response, message = 'Resource not found'): Response { return this.error(res, message, 404); }
  static badRequest(res: Response, message = 'Bad request'): Response { return this.error(res, message, 400); }
  static unauthorized(res: Response, message = 'Unauthorized'): Response { return this.error(res, message, 401); }
  static forbidden(res: Response, message = 'Forbidden'): Response { return this.error(res, message, 403); }
}

export class AppError extends Error {
  statusCode: number;
  isOperational: boolean;
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

export const generateId = (prefix: string = 'id'): string => `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export const paginate = <T>(items: T[], page: number, limit: number): { data: T[]; meta: PaginatedResponse<T>['meta'] } => {
  const total = items.length;
  const totalPages = Math.ceil(total / limit);
  const start = (page - 1) * limit;
  const data = items.slice(start, start + limit);
  return { data, meta: { page, limit, total, totalPages, hasNext: page < totalPages, hasPrev: page > 1 } };
};

export const sortItems = <T>(items: T[], sort: string, order: 'asc' | 'desc'): T[] => {
  return [...items].sort((a: any, b: any) => {
    const aVal = a[sort]; const bVal = b[sort];
    if (aVal < bVal) return order === 'asc' ? -1 : 1;
    if (aVal > bVal) return order === 'asc' ? 1 : -1;
    return 0;
  });
};

export const filterBySearch = <T extends { title?: string; name?: string; description?: string; tags?: string[] }>(items: T[], search: string): T[] => {
  if (!search) return items;
  const q = search.toLowerCase();
  return items.filter(item => 
    item.title?.toLowerCase().includes(q) ||
    item.name?.toLowerCase().includes(q) ||
    item.description?.toLowerCase().includes(q) ||
    item.tags?.some(t => t.toLowerCase().includes(q))
  );
};
