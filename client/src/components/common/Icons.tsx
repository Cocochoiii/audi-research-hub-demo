import React from 'react';
import type { DocumentType } from '@/types';

export const AudiRings: React.FC<{ size?: number; className?: string }> = ({ size = 40, className }) => (
  <svg width={size * 2.5} height={size} viewBox="0 0 120 48" fill="none" className={className}>
    <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="3" fill="none" />
    <circle cx="48" cy="24" r="20" stroke="currentColor" strokeWidth="3" fill="none" />
    <circle cx="72" cy="24" r="20" stroke="currentColor" strokeWidth="3" fill="none" />
    <circle cx="96" cy="24" r="20" stroke="currentColor" strokeWidth="3" fill="none" />
  </svg>
);

export const DocumentIcon: React.FC<{ type: DocumentType; size?: number }> = ({ type, size = 24 }) => {
  const colors: Record<DocumentType, string> = { pdf: '#EF4444', pptx: '#F97316', xlsx: '#22C55E', docx: '#3B82F6', video: '#8B5CF6', image: '#EC4899', other: '#6B7280' };
  const labels: Record<DocumentType, string> = { pdf: 'PDF', pptx: 'PPT', xlsx: 'XLS', docx: 'DOC', video: 'VID', image: 'IMG', other: 'FILE' };
  return (
    <div className="relative" style={{ width: size, height: size * 1.25 }}>
      <svg viewBox="0 0 24 30" fill="none" className="w-full h-full">
        <path d="M2 4C2 2.89543 2.89543 2 4 2H14L22 10V26C22 27.1046 21.1046 28 20 28H4C2.89543 28 2 27.1046 2 26V4Z" fill={colors[type]} fillOpacity="0.2" stroke={colors[type]} strokeWidth="1.5" />
        <path d="M14 2V8C14 9.10457 14.8954 10 16 10H22" stroke={colors[type]} strokeWidth="1.5" />
      </svg>
      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[8px] font-bold" style={{ color: colors[type] }}>{labels[type]}</span>
    </div>
  );
};
