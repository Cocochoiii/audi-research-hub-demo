import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, Download, Calendar, Users, ArrowRight } from 'lucide-react';
import { cn, formatCategoryLabel, formatCompactNumber, formatRelativeDate, getStatusColor, getCategoryColor } from '@/utils';
import { Badge, Avatar, Card } from '@/components/common';
import type { Study } from '@/types';

interface StudyCardProps { study: Study; variant?: 'default' | 'compact' | 'featured'; }

export const StudyCard: React.FC<StudyCardProps> = ({ study, variant = 'default' }) => {
  if (variant === 'compact') {
    return (
      <Link to={`/study/${study.id}`} className="flex items-center gap-4 p-4 hover:bg-audi-gray-800/50 transition-colors">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Badge className={getStatusColor(study.status)} style={{ fontSize: '10px', padding: '2px 6px' }}>{study.status}</Badge>
            <span className="text-xs text-audi-gray-500">{formatRelativeDate(study.updatedAt)}</span>
          </div>
          <h4 className="text-sm font-medium text-white truncate">{study.title}</h4>
          <p className="text-xs text-audi-gray-500 mt-1">{formatCategoryLabel(study.category)} • {study.year}</p>
        </div>
        <div className="flex items-center gap-4 text-xs text-audi-gray-500">
          <span className="flex items-center gap-1"><Eye size={12} />{formatCompactNumber(study.viewCount)}</span>
          <ArrowRight size={14} className="text-audi-gray-600" />
        </div>
      </Link>
    );
  }

  if (variant === 'featured') {
    return (
      <Link to={`/study/${study.id}`}>
        <motion.div whileHover={{ y: -4 }} className="h-full">
          <Card className="h-full p-5 card-hover card-glow relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-audi-red/5 rounded-full blur-2xl -mr-16 -mt-16" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <Badge className={getStatusColor(study.status)}>{study.status}</Badge>
                <Badge className={getCategoryColor(study.category)}>{formatCategoryLabel(study.category)}</Badge>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2">{study.title}</h3>
              <p className="text-sm text-audi-gray-400 line-clamp-2 mb-4">{study.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex -space-x-2">
                  {study.authors.slice(0, 3).map(author => <Avatar key={author.id} name={author.name} size="sm" />)}
                  {study.authors.length > 3 && <span className="w-8 h-8 rounded-full bg-audi-gray-800 flex items-center justify-center text-xs text-audi-gray-400">+{study.authors.length - 3}</span>}
                </div>
                <div className="flex items-center gap-3 text-xs text-audi-gray-500">
                  <span className="flex items-center gap-1"><Eye size={12} />{formatCompactNumber(study.viewCount)}</span>
                  <span className="flex items-center gap-1"><Download size={12} />{formatCompactNumber(study.downloadCount)}</span>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </Link>
    );
  }

  return (
    <Link to={`/study/${study.id}`}>
      <motion.div whileHover={{ y: -2 }}>
        <Card className="p-5 card-hover h-full">
          <div className="flex items-center gap-2 mb-3">
            <Badge className={getStatusColor(study.status)}>{study.status}</Badge>
            <Badge className={getCategoryColor(study.category)}>{formatCategoryLabel(study.category)}</Badge>
          </div>
          <h3 className="font-semibold text-white mb-2 line-clamp-2">{study.title}</h3>
          <p className="text-sm text-audi-gray-400 line-clamp-2 mb-4">{study.description}</p>
          {study.tags.length > 0 && <div className="flex flex-wrap gap-1.5 mb-4">{study.tags.slice(0, 3).map(tag => <span key={tag} className="px-2 py-0.5 bg-audi-gray-800/50 rounded text-xs text-audi-gray-400">{tag}</span>)}</div>}
          <div className="flex items-center justify-between pt-3 border-t border-audi-gray-800">
            <div className="flex items-center gap-2"><Calendar size={14} className="text-audi-gray-500" /><span className="text-sm text-audi-gray-500">{study.year}</span></div>
            <div className="flex items-center gap-3 text-xs text-audi-gray-500">
              <span className="flex items-center gap-1"><Eye size={12} />{formatCompactNumber(study.viewCount)}</span>
              <span className="flex items-center gap-1"><Download size={12} />{formatCompactNumber(study.downloadCount)}</span>
            </div>
          </div>
        </Card>
      </motion.div>
    </Link>
  );
};
