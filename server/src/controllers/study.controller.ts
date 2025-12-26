import { Response, NextFunction } from 'express';
import { StudyService } from '../services';
import { ApiResponseHelper } from '../utils';
import type { AuthRequest, StudyFilters } from '../types';

export class StudyController {
  static getAll(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const filters: StudyFilters = {
        page: parseInt(req.query.page as string) || 1,
        limit: parseInt(req.query.limit as string) || 10,
        category: req.query.category as any,
        status: req.query.status as any,
        year: req.query.year ? parseInt(req.query.year as string) : undefined,
        search: req.query.search as string,
        featured: req.query.featured === 'true',
        sort: req.query.sort as string || 'updatedAt',
        order: (req.query.order as 'asc' | 'desc') || 'desc',
      };
      const result = StudyService.getAll(filters);
      return res.json({ success: true, ...result });
    } catch (error) { next(error); }
  }

  static getById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const study = StudyService.getById(req.params.id);
      const related = StudyService.getRelated(req.params.id);
      return ApiResponseHelper.success(res, { study, related });
    } catch (error) { next(error); }
  }

  static getFeatured(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const limit = parseInt(req.query.limit as string) || 6;
      const studies = StudyService.getFeatured(limit);
      return ApiResponseHelper.success(res, studies);
    } catch (error) { next(error); }
  }

  static getRecent(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const studies = StudyService.getRecent(limit);
      return ApiResponseHelper.success(res, studies);
    } catch (error) { next(error); }
  }

  static search(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const query = req.query.q as string || '';
      const studies = StudyService.search(query);
      return ApiResponseHelper.success(res, studies);
    } catch (error) { next(error); }
  }

  static getTags(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const tags = StudyService.getAllTags();
      return ApiResponseHelper.success(res, tags);
    } catch (error) { next(error); }
  }

  static getStats(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const stats = StudyService.getStats();
      return ApiResponseHelper.success(res, stats);
    } catch (error) { next(error); }
  }

  static create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) return ApiResponseHelper.unauthorized(res);
      const study = StudyService.create(req.body, req.user.id);
      return ApiResponseHelper.created(res, study);
    } catch (error) { next(error); }
  }

  static update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const study = StudyService.update(req.params.id, req.body);
      return ApiResponseHelper.success(res, study, 'Study updated');
    } catch (error) { next(error); }
  }

  static delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      StudyService.delete(req.params.id);
      return ApiResponseHelper.success(res, null, 'Study deleted');
    } catch (error) { next(error); }
  }

  static download(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      StudyService.incrementDownload(req.params.id);
      return ApiResponseHelper.success(res, null, 'Download recorded');
    } catch (error) { next(error); }
  }
}
