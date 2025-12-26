import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { StudyCategory, StudyStatus, ImpactLevel, TrendRing } from '@/types';

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const formatDate = (date: string | Date) => new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
export const formatDateTime = (date: string | Date) => new Date(date).toLocaleString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
export const formatRelativeDate = (date: string | Date): string => {
  const now = new Date(); const d = new Date(date);
  const diff = Math.floor((now.getTime() - d.getTime()) / 1000);
  if (diff < 60) return 'Just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
  return formatDate(date);
};

export const formatNumber = (num: number) => new Intl.NumberFormat('en-US').format(num);
export const formatCompactNumber = (num: number): string => {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
};
export const formatPercentage = (value: number, decimals = 0) => `${value.toFixed(decimals)}%`;
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024; const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
};

export const truncate = (str: string, length: number) => str.length > length ? `${str.substring(0, length)}...` : str;
export const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);
export const formatCategoryLabel = (category: StudyCategory): string => category.split('-').map(capitalize).join(' ');

export const getStatusColor = (status: StudyStatus): string => ({
  'completed': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  'in-progress': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  'draft': 'bg-gray-500/20 text-gray-400 border-gray-500/30',
  'archived': 'bg-gray-600/20 text-gray-500 border-gray-600/30',
}[status] || 'bg-gray-500/20 text-gray-400');

export const getCategoryColor = (category: StudyCategory): string => ({
  'consumer-insights': 'bg-blue-500/20 text-blue-400',
  'product-research': 'bg-purple-500/20 text-purple-400',
  'market-trends': 'bg-cyan-500/20 text-cyan-400',
  'digital-experience': 'bg-indigo-500/20 text-indigo-400',
  'brand-strategy': 'bg-rose-500/20 text-rose-400',
  'customer-journey': 'bg-orange-500/20 text-orange-400',
  'technology': 'bg-teal-500/20 text-teal-400',
  'sustainability': 'bg-green-500/20 text-green-400',
  'competitor-analysis': 'bg-red-500/20 text-red-400',
}[category] || 'bg-gray-500/20 text-gray-400');

export const getImpactColor = (impact: ImpactLevel): string => ({
  'high': 'bg-rose-500/20 text-rose-400', 'medium': 'bg-amber-500/20 text-amber-400', 'low': 'bg-gray-500/20 text-gray-400',
}[impact]);

export const getRingColor = (ring: TrendRing): string => ({
  'adopt': '#22C55E', 'trial': '#3B82F6', 'assess': '#F59E0B', 'hold': '#EF4444',
}[ring]);

export const debounce = <T extends (...args: any[]) => any>(fn: T, delay: number) => {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => { clearTimeout(timeoutId); timeoutId = setTimeout(() => fn(...args), delay); };
};

export const copyToClipboard = async (text: string): Promise<boolean> => {
  try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
};
