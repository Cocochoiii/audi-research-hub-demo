import { db } from '../models/database';
import { generateId, paginate, sortItems, filterBySearch, AppError } from '../utils';
import type { Study, StudyFilters, PaginatedResponse, StudyCategory, StudyStatus } from '../types';

export class StudyService {
  static getAll(filters: StudyFilters): PaginatedResponse<Study> {
    let studies = [...db.studies];

    // Apply filters
    if (filters.category) studies = studies.filter(s => s.category === filters.category);
    if (filters.status) studies = studies.filter(s => s.status === filters.status);
    if (filters.year) studies = studies.filter(s => s.year === filters.year);
    if (filters.featured) studies = studies.filter(s => s.isFeatured);
    if (filters.search) studies = filterBySearch(studies, filters.search);
    if (filters.tags?.length) studies = studies.filter(s => filters.tags!.some(t => s.tags.includes(t)));

    // Sort
    const sort = filters.sort || 'updatedAt';
    const order = filters.order || 'desc';
    studies = sortItems(studies, sort, order);

    // Paginate
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    return paginate(studies, page, limit);
  }

  static getById(id: string): Study {
    const study = db.studies.find(s => s.id === id);
    if (!study) throw new AppError('Study not found', 404);
    study.viewCount++;
    return study;
  }

  static getRelated(studyId: string, limit: number = 5): Study[] {
    const study = db.studies.find(s => s.id === studyId);
    if (!study) return [];

    return db.studies
      .filter(s => s.id !== studyId && (s.category === study.category || s.tags.some(t => study.tags.includes(t))))
      .slice(0, limit);
  }

  static getFeatured(limit: number = 6): Study[] {
    return db.studies.filter(s => s.isFeatured).sort((a, b) => b.viewCount - a.viewCount).slice(0, limit);
  }

  static getRecent(limit: number = 10): Study[] {
    return [...db.studies].sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime()).slice(0, limit);
  }

  static search(query: string): Study[] {
    return filterBySearch(db.studies, query);
  }

  static getAllTags(): string[] {
    const tagCounts = new Map<string, number>();
    db.studies.forEach(s => s.tags.forEach(t => tagCounts.set(t, (tagCounts.get(t) || 0) + 1)));
    return Array.from(tagCounts.entries()).sort((a, b) => b[1] - a[1]).map(([tag]) => tag);
  }

  static getStats(): { byStatus: Record<StudyStatus, number>; byCategory: Record<StudyCategory, number>; byYear: { year: number; count: number }[] } {
    const byStatus: Record<string, number> = {};
    const byCategory: Record<string, number> = {};
    const byYear: Map<number, number> = new Map();

    db.studies.forEach(s => {
      byStatus[s.status] = (byStatus[s.status] || 0) + 1;
      byCategory[s.category] = (byCategory[s.category] || 0) + 1;
      byYear.set(s.year, (byYear.get(s.year) || 0) + 1);
    });

    return {
      byStatus: byStatus as Record<StudyStatus, number>,
      byCategory: byCategory as Record<StudyCategory, number>,
      byYear: Array.from(byYear.entries()).map(([year, count]) => ({ year, count })).sort((a, b) => b.year - a.year),
    };
  }

  static create(data: Partial<Study>, userId: string): Study {
    const user = db.users.find(u => u.id === userId);
    if (!user) throw new AppError('User not found', 404);

    const study: Study = {
      id: generateId('study'),
      title: data.title!,
      description: data.description!,
      summary: data.summary,
      category: data.category!,
      status: data.status || 'draft',
      accessLevel: data.accessLevel || 'internal',
      year: data.year || new Date().getFullYear(),
      quarter: data.quarter,
      region: data.region || [],
      authors: [{ id: user.id, name: user.name, email: user.email, department: user.department }],
      tags: data.tags || [],
      methodology: data.methodology,
      sampleSize: data.sampleSize,
      isFeatured: false,
      viewCount: 0,
      downloadCount: 0,
      findings: data.findings || [],
      documents: data.documents || [],
      metrics: data.metrics || [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    db.studies.push(study);
    return study;
  }

  static update(id: string, data: Partial<Study>): Study {
    const study = db.studies.find(s => s.id === id);
    if (!study) throw new AppError('Study not found', 404);

    Object.assign(study, {
      ...data,
      id: study.id,
      createdAt: study.createdAt,
      updatedAt: new Date(),
    });

    return study;
  }

  static delete(id: string): void {
    const index = db.studies.findIndex(s => s.id === id);
    if (index === -1) throw new AppError('Study not found', 404);
    db.studies.splice(index, 1);
  }

  static incrementDownload(id: string): void {
    const study = db.studies.find(s => s.id === id);
    if (study) study.downloadCount++;
  }
}
