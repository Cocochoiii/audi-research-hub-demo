import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Eye, Download, Calendar, Users, MapPin, FileText, BarChart3, Lightbulb, Share2, Bookmark, ExternalLink, ChevronRight } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { fetchStudyById, studiesActions } from '@/store';
import { cn, formatDate, formatCompactNumber, formatCategoryLabel, getStatusColor, getCategoryColor, getImpactColor, formatFileSize } from '@/utils';
import { Card, Badge, Button, Spinner, Avatar } from '@/components/common';
import { DocumentIcon } from '@/components/common/Icons';
import { StudyCard } from '@/components/study/StudyCard';

const tabs = [
  { id: 'overview', label: 'Overview', icon: FileText },
  { id: 'findings', label: 'Key Findings', icon: Lightbulb },
  { id: 'documents', label: 'Documents', icon: FileText },
  { id: 'metrics', label: 'Metrics', icon: BarChart3 },
];

const StudyDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { currentStudy: study, relatedStudies, isLoading } = useAppSelector(state => state.studies);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (id) dispatch(fetchStudyById(id));
    return () => { dispatch(studiesActions.clearCurrentStudy()); };
  }, [id, dispatch]);

  if (isLoading || !study) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Breadcrumb */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <Link to="/library" className="inline-flex items-center gap-2 text-audi-gray-400 hover:text-white transition-colors">
          <ArrowLeft size={18} />
          <span>Back to Library</span>
        </Link>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="p-8">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <Badge className={getStatusColor(study.status)}>{study.status}</Badge>
                <Badge className={getCategoryColor(study.category)}>{formatCategoryLabel(study.category)}</Badge>
                {study.isFeatured && <Badge variant="warning">Featured</Badge>}
              </div>
              <h1 className="text-3xl font-bold text-white mb-4">{study.title}</h1>
              <p className="text-lg text-audi-gray-400 mb-6">{study.description}</p>
              
              <div className="flex flex-wrap items-center gap-6 text-sm text-audi-gray-500">
                <div className="flex items-center gap-2"><Calendar size={16} /><span>{study.year}{study.quarter && ` Q${study.quarter}`}</span></div>
                <div className="flex items-center gap-2"><MapPin size={16} /><span>{study.region.join(', ')}</span></div>
                <div className="flex items-center gap-2"><Eye size={16} /><span>{formatCompactNumber(study.viewCount)} views</span></div>
                <div className="flex items-center gap-2"><Download size={16} /><span>{formatCompactNumber(study.downloadCount)} downloads</span></div>
              </div>

              <div className="flex items-center gap-3 mt-6 pt-6 border-t border-audi-gray-800">
                <Button variant="primary" leftIcon={<Download size={18} />}>Download Report</Button>
                <Button variant="secondary" leftIcon={<Share2 size={18} />}>Share</Button>
                <Button variant="ghost" leftIcon={<Bookmark size={18} />}>Save</Button>
              </div>
            </Card>
          </motion.div>

          {/* Tabs */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <div className="flex gap-1 p-1 bg-audi-gray-900 rounded-xl border border-audi-gray-800">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all flex-1 justify-center',
                    activeTab === tab.id 
                      ? 'bg-audi-red text-white' 
                      : 'text-audi-gray-400 hover:text-white hover:bg-audi-gray-800'
                  )}
                >
                  <tab.icon size={16} />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Tab Content */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            {activeTab === 'overview' && (
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Study Overview</h3>
                {study.summary && <p className="text-audi-gray-300 leading-relaxed mb-6">{study.summary}</p>}
                {study.methodology && (
                  <div className="mb-6">
                    <h4 className="text-sm font-medium text-audi-gray-400 mb-2">Methodology</h4>
                    <p className="text-audi-gray-300">{study.methodology}</p>
                  </div>
                )}
                {study.sampleSize && (
                  <div className="flex items-center gap-4 p-4 bg-audi-gray-800/50 rounded-xl">
                    <Users size={24} className="text-audi-red" />
                    <div><p className="text-2xl font-bold text-white">{formatCompactNumber(study.sampleSize)}</p><p className="text-sm text-audi-gray-500">Sample Size</p></div>
                  </div>
                )}
                {study.tags.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-audi-gray-800">
                    <h4 className="text-sm font-medium text-audi-gray-400 mb-3">Tags</h4>
                    <div className="flex flex-wrap gap-2">{study.tags.map(tag => <span key={tag} className="px-3 py-1 bg-audi-gray-800 rounded-full text-sm text-audi-gray-300">{tag}</span>)}</div>
                  </div>
                )}
              </Card>
            )}

            {activeTab === 'findings' && (
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Key Findings</h3>
                {study.findings.length > 0 ? (
                  <div className="space-y-4">
                    {study.findings.map((finding, i) => (
                      <div key={finding.id} className="p-4 bg-audi-gray-800/50 rounded-xl border-l-4" style={{ borderColor: finding.impact === 'high' ? '#EF4444' : finding.impact === 'medium' ? '#F59E0B' : '#6B7280' }}>
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <h4 className="font-medium text-white">{finding.title}</h4>
                          <Badge className={getImpactColor(finding.impact)}>{finding.impact} impact</Badge>
                        </div>
                        <p className="text-audi-gray-400 text-sm">{finding.description}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-audi-gray-500 text-center py-8">No findings documented yet</p>
                )}
              </Card>
            )}

            {activeTab === 'documents' && (
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Documents</h3>
                {study.documents.length > 0 ? (
                  <div className="space-y-3">
                    {study.documents.map(doc => (
                      <div key={doc.id} className="flex items-center gap-4 p-4 bg-audi-gray-800/50 rounded-xl hover:bg-audi-gray-800 transition-colors group cursor-pointer">
                        <DocumentIcon type={doc.type} size={32} />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-white truncate">{doc.name}</p>
                          <p className="text-sm text-audi-gray-500">{formatFileSize(doc.size)} • {formatDate(doc.uploadedAt)}</p>
                        </div>
                        <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100" leftIcon={<Download size={16} />}>Download</Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-audi-gray-500 text-center py-8">No documents attached</p>
                )}
              </Card>
            )}

            {activeTab === 'metrics' && (
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Key Metrics</h3>
                {study.metrics.length > 0 ? (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {study.metrics.map(metric => (
                      <div key={metric.id} className="p-4 bg-audi-gray-800/50 rounded-xl">
                        <p className="text-sm text-audi-gray-500 mb-1">{metric.label}</p>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-bold text-white">{metric.value}</span>
                          {metric.unit && <span className="text-audi-gray-400">{metric.unit}</span>}
                          {metric.change !== undefined && (
                            <span className={cn('text-sm', metric.change >= 0 ? 'text-emerald-400' : 'text-red-400')}>
                              {metric.change >= 0 ? '+' : ''}{metric.change}%
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-audi-gray-500 text-center py-8">No metrics recorded</p>
                )}
              </Card>
            )}
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Authors */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><Users size={18} />Authors</h3>
              <div className="space-y-4">
                {study.authors.map(author => (
                  <div key={author.id} className="flex items-center gap-3">
                    <Avatar name={author.name} size="md" />
                    <div className="min-w-0">
                      <p className="font-medium text-white truncate">{author.name}</p>
                      <p className="text-sm text-audi-gray-500 truncate">{author.department}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Related Studies */}
          {relatedStudies.length > 0 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Related Studies</h3>
                <div className="space-y-4">
                  {relatedStudies.map(related => (
                    <Link key={related.id} to={`/study/${related.id}`} className="block p-3 hover:bg-audi-gray-800 rounded-lg transition-colors group">
                      <p className="font-medium text-white group-hover:text-audi-red transition-colors line-clamp-2 mb-1">{related.title}</p>
                      <div className="flex items-center gap-2 text-xs text-audi-gray-500">
                        <span>{related.year}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1"><Eye size={12} />{formatCompactNumber(related.viewCount)}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudyDetail;
