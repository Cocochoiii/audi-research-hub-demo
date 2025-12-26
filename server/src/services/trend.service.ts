import { db } from '../models/database';
import { generateId, AppError } from '../utils';
import type { TrendItem, TrendStats, TrendRing, TrendQuadrant } from '../types';

export class TrendService {
  static getAll(filters?: { ring?: TrendRing; quadrant?: TrendQuadrant }): TrendItem[] {
    let trends = [...db.trends];
    if (filters?.ring) trends = trends.filter(t => t.ring === filters.ring);
    if (filters?.quadrant) trends = trends.filter(t => t.quadrant === filters.quadrant);
    return trends.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  }

  static getById(id: string): TrendItem {
    const trend = db.trends.find(t => t.id === id);
    if (!trend) throw new AppError('Trend not found', 404);
    return trend;
  }

  static getStats(): TrendStats {
    const trends = db.trends;
    const byRing: Record<string, number> = { adopt: 0, trial: 0, assess: 0, hold: 0 };
    const byQuadrant: Record<string, number> = { techniques: 0, platforms: 0, tools: 0, languages: 0 };

    trends.forEach(t => {
      byRing[t.ring]++;
      byQuadrant[t.quadrant]++;
    });

    return {
      total: trends.length,
      byRing: byRing as Record<TrendRing, number>,
      byQuadrant: byQuadrant as Record<TrendQuadrant, number>,
      newCount: trends.filter(t => t.isNew).length,
    };
  }

  static create(data: Partial<TrendItem>): TrendItem {
    const trend: TrendItem = {
      id: generateId('trend'),
      name: data.name!,
      description: data.description!,
      ring: data.ring!,
      quadrant: data.quadrant!,
      movement: data.movement || 'new',
      isNew: true,
      tags: data.tags || [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    db.trends.push(trend);
    return trend;
  }

  static update(id: string, data: Partial<TrendItem>): TrendItem {
    const trend = db.trends.find(t => t.id === id);
    if (!trend) throw new AppError('Trend not found', 404);

    Object.assign(trend, {
      ...data,
      id: trend.id,
      createdAt: trend.createdAt,
      updatedAt: new Date(),
    });

    return trend;
  }

  static delete(id: string): void {
    const index = db.trends.findIndex(t => t.id === id);
    if (index === -1) throw new AppError('Trend not found', 404);
    db.trends.splice(index, 1);
  }
}
