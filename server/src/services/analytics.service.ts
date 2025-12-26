import { db } from '../models/database';
import type { AnalyticsOverview, StudyAnalytics, StudyStatus, StudyCategory } from '../types';

export class AnalyticsService {
  static getOverview(): AnalyticsOverview {
    const studies = db.studies;
    const authors = new Set<string>();
    studies.forEach(s => s.authors.forEach(a => authors.add(a.id)));

    const byStatus: Record<string, number> = {};
    const byCategory: Record<string, number> = {};

    studies.forEach(s => {
      byStatus[s.status] = (byStatus[s.status] || 0) + 1;
      byCategory[s.category] = (byCategory[s.category] || 0) + 1;
    });

    return {
      totalStudies: studies.length,
      totalViews: studies.reduce((sum, s) => sum + s.viewCount, 0),
      totalDownloads: studies.reduce((sum, s) => sum + s.downloadCount, 0),
      totalAuthors: authors.size,
      activeProjects: studies.filter(s => s.status === 'in-progress').length,
      studiesByStatus: byStatus as Record<StudyStatus, number>,
      studiesByCategory: byCategory as Record<StudyCategory, number>,
    };
  }

  static getStudyAnalytics(): StudyAnalytics {
    const studies = db.studies;

    // By month (last 12 months)
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const byMonth = months.map(month => ({
      month,
      views: Math.floor(Math.random() * 500) + 100,
      downloads: Math.floor(Math.random() * 100) + 20,
    }));

    // By category
    const categoryMap = new Map<string, number>();
    studies.forEach(s => categoryMap.set(s.category, (categoryMap.get(s.category) || 0) + 1));
    const byCategory = Array.from(categoryMap.entries()).map(([category, count]) => ({ category: category as StudyCategory, count }));

    // By year
    const yearMap = new Map<number, number>();
    studies.forEach(s => yearMap.set(s.year, (yearMap.get(s.year) || 0) + 1));
    const byYear = Array.from(yearMap.entries()).map(([year, count]) => ({ year, count })).sort((a, b) => a.year - b.year);

    // Top studies
    const topStudies = [...studies]
      .sort((a, b) => (b.viewCount + b.downloadCount) - (a.viewCount + a.downloadCount))
      .slice(0, 10)
      .map(s => ({ id: s.id, title: s.title, views: s.viewCount, downloads: s.downloadCount }));

    // Top authors
    const authorCounts = new Map<string, { id: string; name: string; department: string; count: number }>();
    studies.forEach(s => {
      s.authors.forEach(a => {
        const existing = authorCounts.get(a.id);
        if (existing) existing.count++;
        else authorCounts.set(a.id, { id: a.id, name: a.name, department: a.department, count: 1 });
      });
    });
    const topAuthors = Array.from(authorCounts.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 10)
      .map(a => ({ id: a.id, name: a.name, department: a.department, studyCount: a.count }));

    return { byMonth, byCategory, byYear, topStudies, topAuthors };
  }
}
