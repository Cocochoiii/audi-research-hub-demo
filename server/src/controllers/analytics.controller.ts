import { Response, NextFunction } from 'express';
import { AnalyticsService } from '../services';
import { ApiResponseHelper } from '../utils';
import type { AuthRequest } from '../types';

export class AnalyticsController {
  static getOverview(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const overview = AnalyticsService.getOverview();
      return ApiResponseHelper.success(res, overview);
    } catch (error) { next(error); }
  }

  static getStudyAnalytics(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const analytics = AnalyticsService.getStudyAnalytics();
      return ApiResponseHelper.success(res, analytics);
    } catch (error) { next(error); }
  }
}
