import { Response, NextFunction } from 'express';
import { TrendService } from '../services';
import { ApiResponseHelper } from '../utils';
import type { AuthRequest, TrendRing, TrendQuadrant } from '../types';

export class TrendController {
  static getAll(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const filters = {
        ring: req.query.ring as TrendRing | undefined,
        quadrant: req.query.quadrant as TrendQuadrant | undefined,
      };
      const trends = TrendService.getAll(filters);
      return ApiResponseHelper.success(res, trends);
    } catch (error) { next(error); }
  }

  static getById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const trend = TrendService.getById(req.params.id);
      return ApiResponseHelper.success(res, trend);
    } catch (error) { next(error); }
  }

  static getStats(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const stats = TrendService.getStats();
      return ApiResponseHelper.success(res, stats);
    } catch (error) { next(error); }
  }

  static create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const trend = TrendService.create(req.body);
      return ApiResponseHelper.created(res, trend);
    } catch (error) { next(error); }
  }

  static update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const trend = TrendService.update(req.params.id, req.body);
      return ApiResponseHelper.success(res, trend, 'Trend updated');
    } catch (error) { next(error); }
  }

  static delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      TrendService.delete(req.params.id);
      return ApiResponseHelper.success(res, null, 'Trend deleted');
    } catch (error) { next(error); }
  }
}
