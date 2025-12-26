import { Request } from 'express';

export type UserRole = 'admin' | 'researcher' | 'analyst' | 'viewer';
export interface User { id: string; email: string; name: string; passwordHash: string; role: UserRole; department: string; title: string; avatar: string | null; isActive: boolean; createdAt: Date; updatedAt: Date; }
export interface UserPublic { id: string; email: string; name: string; role: UserRole; department: string; title: string; avatar: string | null; }
export interface AuthRequest extends Request { user?: UserPublic; }

export type StudyCategory = 'consumer-insights' | 'product-research' | 'market-trends' | 'digital-experience' | 'brand-strategy' | 'customer-journey' | 'technology' | 'sustainability' | 'competitor-analysis';
export type StudyStatus = 'draft' | 'in-progress' | 'completed' | 'archived';
export type AccessLevel = 'public' | 'internal' | 'restricted' | 'confidential';
export type DocumentType = 'pdf' | 'pptx' | 'xlsx' | 'docx' | 'video' | 'image' | 'other';
export type ImpactLevel = 'high' | 'medium' | 'low';
export type TrendDirection = 'up' | 'down' | 'stable';

export interface Author { id: string; name: string; email: string; department: string; }
export interface Finding { id: string; title: string; description: string; impact: ImpactLevel; }
export interface Document { id: string; name: string; type: DocumentType; size: number; url: string; uploadedAt: Date; uploadedBy: string; }
export interface Metric { id: string; label: string; value: number; unit?: string; trend?: TrendDirection; change?: number; }

export interface Study {
  id: string; title: string; description: string; summary?: string; category: StudyCategory; status: StudyStatus;
  accessLevel: AccessLevel; year: number; quarter?: string | null; region: string[]; authors: Author[];
  tags: string[]; methodology?: string; sampleSize?: number; isFeatured: boolean; viewCount: number;
  downloadCount: number; findings: Finding[]; documents: Document[]; metrics: Metric[]; createdAt: Date; updatedAt: Date;
}

export type TrendRing = 'adopt' | 'trial' | 'assess' | 'hold';
export type TrendQuadrant = 'techniques' | 'platforms' | 'tools' | 'languages';
export type TrendMovement = 'up' | 'down' | 'stable' | 'new';
export interface TrendItem { id: string; name: string; description: string; ring: TrendRing; quadrant: TrendQuadrant; movement: TrendMovement; isNew: boolean; tags: string[]; createdAt: Date; updatedAt: Date; }

export type ActivityType = 'view' | 'download' | 'create' | 'update' | 'delete' | 'login' | 'logout';
export interface ActivityLog { id: string; userId: string; type: ActivityType; entityType: 'study' | 'trend' | 'user'; entityId: string; metadata?: Record<string, any>; createdAt: Date; }

export type NotificationType = 'info' | 'success' | 'warning' | 'error';
export interface Notification { id: string; userId: string; type: NotificationType; title: string; message: string; isRead: boolean; link?: string; createdAt: Date; }

export interface PaginationParams { page?: number; limit?: number; sort?: string; order?: 'asc' | 'desc'; }
export interface StudyFilters extends PaginationParams { category?: StudyCategory; status?: StudyStatus; year?: number; search?: string; tags?: string[]; featured?: boolean; }
export interface PaginatedResponse<T> { data: T[]; meta: { page: number; limit: number; total: number; totalPages: number; hasNext: boolean; hasPrev: boolean; }; }
export interface ApiResponse<T = any> { success: boolean; data?: T; message?: string; error?: string; meta?: Record<string, any>; }

export interface AnalyticsOverview { totalStudies: number; totalViews: number; totalDownloads: number; totalAuthors: number; activeProjects: number; studiesByStatus: Record<StudyStatus, number>; studiesByCategory: Record<StudyCategory, number>; }
export interface StudyAnalytics { byMonth: { month: string; views: number; downloads: number }[]; byCategory: { category: StudyCategory; count: number }[]; byYear: { year: number; count: number }[]; topStudies: { id: string; title: string; views: number; downloads: number }[]; topAuthors: { id: string; name: string; department: string; studyCount: number }[]; }
export interface TrendStats { total: number; byRing: Record<TrendRing, number>; byQuadrant: Record<TrendQuadrant, number>; newCount: number; }

export interface TokenPayload { userId: string; email: string; role: UserRole; }
export interface AuthTokens { accessToken: string; refreshToken: string; expiresIn: number; }
