import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Grid, List, X, SlidersHorizontal, ChevronDown, Library as LibraryIcon } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { fetchStudies, studiesActions, fetchTags } from '@/store';
import { cn, formatCategoryLabel } from '@/utils';
import { Input, Button, Card, Spinner, Badge, EmptyState } from '@/components/common';
import { StudyCard } from '@/components/study/StudyCard';
import type { StudyCategory, StudyStatus } from '@/types';

const categories: { value: StudyCategory; label: string }[] = [
  { value: 'consumer-insights', label: 'Consumer Insights' },
  { value: 'product-research', label: 'Product Research' },
  { value: 'market-trends', label: 'Market Trends' },
  { value: 'digital-experience', label: 'Digital Experience' },
  { value: 'brand-strategy', label: 'Brand Strategy' },
  { value: 'customer-journey', label: 'Customer Journey' },
  { value: 'technology', label: 'Technology' },
  { value: 'sustainability', label: 'Sustainability' },
  { value: 'competitor-analysis', label: 'Competitor Analysis' },
];

const statusOptions: { value: StudyStatus; label: string }[] = [
  { value: 'completed', label: 'Completed' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'draft', label: 'Draft' },
  { value: 'archived', label: 'Archived' },
];

const Library: React.FC = () => {
  const dispatch = useAppDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const { items, meta, filters, tags, isLoading } = useAppSelector(state => state.studies);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState(filters.search || '');

  useEffect(() => { dispatch(fetchTags()); }, [dispatch]);
  
  useEffect(() => {
    const category = searchParams.get('category') as StudyCategory | null;
    const status = searchParams.get('status') as StudyStatus | null;
    const featured = searchParams.get('featured') === 'true';
    dispatch(studiesActions.setFilters({ 
      category: category || undefined, 
      status: status || undefined,
      featured: featured || undefined 
    }));
  }, [searchParams, dispatch]);
  
  useEffect(() => { dispatch(fetchStudies(filters)); }, [dispatch, filters]);

  const handleFilterChange = (key: string, value: string | undefined) => {
    dispatch(studiesActions.setFilters({ [key]: value, page: 1 }));
    setSearchParams(prev => { 
      if (value) prev.set(key, value); 
      else prev.delete(key); 
      return prev; 
    });
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(studiesActions.setFilters({ search: searchQuery, page: 1 }));
  };

  const clearFilters = () => { 
    dispatch(studiesActions.resetFilters()); 
    setSearchParams({}); 
    setSearchQuery(''); 
  };

  const activeFiltersCount = [filters.category, filters.status, filters.year, filters.search, filters.featured].filter(Boolean).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-audi-red/10 rounded-lg">
              <LibraryIcon size={24} className="text-audi-red" />
            </div>
            <h1 className="text-2xl font-bold text-white">Research Library</h1>
          </div>
          <p className="text-audi-gray-400">
            {meta?.total || 0} studies • Browse and discover research insights
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex items-center gap-3">
          <form onSubmit={handleSearch} className="relative">
            <Input 
              placeholder="Search library..." 
              value={searchQuery} 
              onChange={e => setSearchQuery(e.target.value)} 
              leftIcon={<Search size={18} />} 
              className="w-64" 
            />
          </form>
          <Button 
            variant={showFilters ? 'primary' : 'secondary'} 
            onClick={() => setShowFilters(!showFilters)} 
            leftIcon={<SlidersHorizontal size={16} />}
          >
            Filters
            {activeFiltersCount > 0 && (
              <span className="ml-1.5 px-1.5 py-0.5 bg-white/20 rounded text-xs">{activeFiltersCount}</span>
            )}
          </Button>
          <div className="flex border border-audi-gray-700 rounded-lg overflow-hidden">
            <button 
              onClick={() => setViewMode('grid')} 
              className={cn('p-2.5 transition-colors', viewMode === 'grid' ? 'bg-audi-red text-white' : 'text-audi-gray-400 hover:text-white')}
            >
              <Grid size={18} />
            </button>
            <button 
              onClick={() => setViewMode('list')} 
              className={cn('p-2.5 transition-colors', viewMode === 'list' ? 'bg-audi-red text-white' : 'text-audi-gray-400 hover:text-white')}
            >
              <List size={18} />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Filters Panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }} 
            animate={{ opacity: 1, height: 'auto' }} 
            exit={{ opacity: 0, height: 0 }}
          >
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-white">Filter Studies</h3>
                {activeFiltersCount > 0 && (
                  <Button variant="ghost" size="sm" onClick={clearFilters} leftIcon={<X size={14} />}>
                    Clear all filters
                  </Button>
                )}
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <label className="block text-sm font-medium text-audi-gray-400 mb-2">Category</label>
                  <div className="relative">
                    <select 
                      value={filters.category || ''} 
                      onChange={e => handleFilterChange('category', e.target.value || undefined)} 
                      className="w-full px-4 py-2.5 bg-audi-gray-900 border border-audi-gray-700 rounded-lg text-white appearance-none cursor-pointer focus:border-audi-red focus:ring-1 focus:ring-audi-red/50"
                    >
                      <option value="">All Categories</option>
                      {categories.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                    </select>
                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-audi-gray-500 pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-audi-gray-400 mb-2">Status</label>
                  <div className="relative">
                    <select 
                      value={filters.status || ''} 
                      onChange={e => handleFilterChange('status', e.target.value || undefined)} 
                      className="w-full px-4 py-2.5 bg-audi-gray-900 border border-audi-gray-700 rounded-lg text-white appearance-none cursor-pointer focus:border-audi-red focus:ring-1 focus:ring-audi-red/50"
                    >
                      <option value="">All Statuses</option>
                      {statusOptions.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                    </select>
                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-audi-gray-500 pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-audi-gray-400 mb-2">Year</label>
                  <div className="relative">
                    <select 
                      value={filters.year || ''} 
                      onChange={e => handleFilterChange('year', e.target.value || undefined)} 
                      className="w-full px-4 py-2.5 bg-audi-gray-900 border border-audi-gray-700 rounded-lg text-white appearance-none cursor-pointer focus:border-audi-red focus:ring-1 focus:ring-audi-red/50"
                    >
                      <option value="">All Years</option>
                      {[2024, 2023, 2022, 2021, 2020].map(y => <option key={y} value={y}>{y}</option>)}
                    </select>
                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-audi-gray-500 pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-audi-gray-400 mb-2">Sort By</label>
                  <div className="relative">
                    <select 
                      value={filters.sort || 'updatedAt'} 
                      onChange={e => dispatch(studiesActions.setFilters({ sort: e.target.value }))} 
                      className="w-full px-4 py-2.5 bg-audi-gray-900 border border-audi-gray-700 rounded-lg text-white appearance-none cursor-pointer focus:border-audi-red focus:ring-1 focus:ring-audi-red/50"
                    >
                      <option value="updatedAt">Recently Updated</option>
                      <option value="createdAt">Newest First</option>
                      <option value="viewCount">Most Viewed</option>
                      <option value="downloadCount">Most Downloaded</option>
                      <option value="title">Title A-Z</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-audi-gray-500 pointer-events-none" />
                  </div>
                </div>
              </div>
              
              {/* Popular Tags */}
              {tags.length > 0 && (
                <div className="mt-6 pt-6 border-t border-audi-gray-800">
                  <label className="block text-sm font-medium text-audi-gray-400 mb-3">Popular Tags</label>
                  <div className="flex flex-wrap gap-2">
                    {tags.slice(0, 12).map(tag => (
                      <button 
                        key={tag}
                        onClick={() => {
                          setSearchQuery(tag);
                          dispatch(studiesActions.setFilters({ search: tag, page: 1 }));
                        }}
                        className="px-3 py-1.5 bg-audi-gray-800 hover:bg-audi-gray-700 border border-audi-gray-700 rounded-full text-sm text-audi-gray-300 transition-colors"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results */}
      {isLoading ? (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : items.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <EmptyState 
            icon={<LibraryIcon size={48} />}
            title="No studies found" 
            description="Try adjusting your filters or search terms" 
            action={<Button onClick={clearFilters}>Clear Filters</Button>} 
          />
        </motion.div>
      ) : (
        <>
          <div className={cn(
            viewMode === 'grid' 
              ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-6' 
              : 'divide-y divide-audi-gray-800 border border-audi-gray-800 rounded-xl overflow-hidden'
          )}>
            {items.map((study, i) => (
              <motion.div 
                key={study.id} 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ delay: i * 0.03 }}
              >
                {viewMode === 'grid' ? (
                  <StudyCard study={study} />
                ) : (
                  <div className="bg-audi-gray-900/50">
                    <StudyCard study={study} variant="compact" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
          
          {/* Pagination */}
          {meta && meta.totalPages > 1 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-center gap-2 pt-8">
              <Button 
                variant="secondary" 
                disabled={!meta.hasPrev} 
                onClick={() => dispatch(studiesActions.setFilters({ page: (filters.page || 1) - 1 }))}
              >
                Previous
              </Button>
              <div className="flex items-center gap-1 px-4">
                {Array.from({ length: Math.min(5, meta.totalPages) }, (_, i) => {
                  const page = i + 1;
                  return (
                    <button
                      key={page}
                      onClick={() => dispatch(studiesActions.setFilters({ page }))}
                      className={cn(
                        'w-10 h-10 rounded-lg text-sm font-medium transition-colors',
                        meta.page === page 
                          ? 'bg-audi-red text-white' 
                          : 'text-audi-gray-400 hover:bg-audi-gray-800'
                      )}
                    >
                      {page}
                    </button>
                  );
                })}
                {meta.totalPages > 5 && (
                  <>
                    <span className="px-2 text-audi-gray-600">...</span>
                    <button
                      onClick={() => dispatch(studiesActions.setFilters({ page: meta.totalPages }))}
                      className="w-10 h-10 rounded-lg text-sm font-medium text-audi-gray-400 hover:bg-audi-gray-800"
                    >
                      {meta.totalPages}
                    </button>
                  </>
                )}
              </div>
              <Button 
                variant="secondary" 
                disabled={!meta.hasNext} 
                onClick={() => dispatch(studiesActions.setFilters({ page: (filters.page || 1) + 1 }))}
              >
                Next
              </Button>
            </motion.div>
          )}
        </>
      )}
    </div>
  );
};

export default Library;
