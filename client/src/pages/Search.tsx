import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search as SearchIcon, Sparkles, Clock, TrendingUp, X, ArrowRight, Zap } from 'lucide-react';
import { useDebounce } from '@/hooks';
import { studiesApi } from '@/api';
import { Card, Spinner } from '@/components/common';
import { StudyCard } from '@/components/study/StudyCard';
import { AudiRings } from '@/components/common/Icons';
import type { Study } from '@/types';

const popularSearches = ['NEV Consumer', 'Brand Perception', 'Digital Experience', 'Sustainability', 'ADAS Features', 'Gen Z Attitudes', 'Premium Segment', 'EV Charging'];
const recentSearches = ['Premium NEV Study', 'Customer Journey Mapping', 'Competitor Analysis BBA'];

const SearchPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Study[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const debouncedQuery = useDebounce(query, 300);

  const performSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) { setResults([]); setHasSearched(false); return; }
    setIsSearching(true);
    try {
      const data = await studiesApi.search(searchQuery);
      setResults(data);
      setHasSearched(true);
    } catch (error) { console.error('Search failed:', error); }
    finally { setIsSearching(false); }
  }, []);

  useEffect(() => { performSearch(debouncedQuery); }, [debouncedQuery, performSearch]);

  return (
    <div className="max-w-5xl mx-auto">
      {/* Hero Section */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
        <div className="relative inline-block mb-6">
          <div className="absolute inset-0 bg-audi-red/20 blur-2xl rounded-full" />
          <div className="relative inline-flex items-center gap-2 px-4 py-2 bg-audi-gray-900 border border-audi-red/30 rounded-full">
            <Sparkles size={16} className="text-audi-red" />
            <span className="text-sm text-audi-red font-medium">AI-Powered Research Search</span>
          </div>
        </div>
        <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
          Discover <span className="text-gradient">Insights</span>
        </h1>
        <p className="text-lg text-audi-gray-400 max-w-2xl mx-auto">
          Search across thousands of research studies, findings, and trends from Audi Innovation Research
        </p>
      </motion.div>

      {/* Search Box */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-12">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-audi-red via-purple-500 to-blue-500 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition-opacity" />
          <div className="relative">
            <input
              type="text" 
              value={query} 
              onChange={e => setQuery(e.target.value)} 
              placeholder="Search studies, topics, authors, findings..."
              className="w-full px-8 py-6 pl-16 bg-audi-gray-900 border border-audi-gray-700 rounded-2xl text-white text-lg placeholder-audi-gray-500 focus:border-audi-red focus:ring-2 focus:ring-audi-red/20 focus:outline-none transition-all"
              autoFocus
            />
            <div className="absolute left-6 top-1/2 -translate-y-1/2">
              {isSearching ? (
                <div className="w-6 h-6 border-2 border-audi-gray-600 border-t-audi-red rounded-full animate-spin" />
              ) : (
                <SearchIcon size={24} className="text-audi-gray-500" />
              )}
            </div>
            {query && (
              <button 
                onClick={() => setQuery('')} 
                className="absolute right-6 top-1/2 -translate-y-1/2 p-2 text-audi-gray-500 hover:text-white hover:bg-audi-gray-800 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            )}
          </div>
        </div>
        
        {/* Quick Actions */}
        <div className="flex items-center justify-center gap-4 mt-4">
          <span className="text-sm text-audi-gray-500">Try:</span>
          {['NEV trends', 'sustainability', 'Gen Z'].map(term => (
            <button 
              key={term}
              onClick={() => setQuery(term)}
              className="px-3 py-1 text-sm text-audi-gray-400 hover:text-white hover:bg-audi-gray-800 rounded-full transition-colors"
            >
              {term}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Results / Suggestions */}
      <AnimatePresence mode="wait">
        {isSearching ? (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center py-16">
            <div className="relative">
              <AudiRings size={40} className="text-audi-red rings-animate" />
            </div>
            <p className="text-audi-gray-400 mt-4">Searching research database...</p>
          </motion.div>
        ) : hasSearched ? (
          <motion.div key="results" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <div className="flex items-center justify-between mb-6">
              <p className="text-audi-gray-400">
                Found <span className="text-white font-medium">{results.length}</span> results for "<span className="text-audi-red">{query}</span>"
              </p>
            </div>
            {results.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">
                {results.map((study, i) => (
                  <motion.div 
                    key={study.id} 
                    initial={{ opacity: 0, y: 20 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    transition={{ delay: i * 0.05 }}
                  >
                    <StudyCard study={study} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <Card className="p-16 text-center">
                <div className="w-20 h-20 mx-auto bg-audi-gray-800 rounded-full flex items-center justify-center mb-6">
                  <SearchIcon size={32} className="text-audi-gray-600" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">No results found</h3>
                <p className="text-audi-gray-400 mb-6">We couldn't find any studies matching your search</p>
                <button 
                  onClick={() => setQuery('')}
                  className="text-audi-red hover:text-audi-red-light transition-colors"
                >
                  Clear search and try again
                </button>
              </Card>
            )}
          </motion.div>
        ) : (
          <motion.div key="suggestions" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="grid lg:grid-cols-2 gap-6">
            {/* Popular Searches */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-audi-red/10 rounded-lg">
                  <TrendingUp size={20} className="text-audi-red" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Popular Searches</h3>
                  <p className="text-sm text-audi-gray-500">What others are exploring</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map(term => (
                  <button 
                    key={term} 
                    onClick={() => setQuery(term)} 
                    className="px-4 py-2 bg-audi-gray-800 hover:bg-audi-gray-700 border border-audi-gray-700 hover:border-audi-gray-600 rounded-xl text-sm text-audi-gray-300 hover:text-white transition-all"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </Card>

            {/* Recent Searches */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-audi-gray-800 rounded-lg">
                  <Clock size={20} className="text-audi-gray-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Recent Searches</h3>
                  <p className="text-sm text-audi-gray-500">Your search history</p>
                </div>
              </div>
              <div className="space-y-2">
                {recentSearches.map(term => (
                  <button 
                    key={term} 
                    onClick={() => setQuery(term)} 
                    className="w-full flex items-center justify-between px-4 py-3 hover:bg-audi-gray-800 rounded-xl text-audi-gray-400 hover:text-white transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <Clock size={16} className="text-audi-gray-600" />
                      <span>{term}</span>
                    </div>
                    <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            </Card>

            {/* Search Tips */}
            <Card className="lg:col-span-2 p-6 bg-gradient-to-r from-audi-gray-900 to-audi-gray-900/50">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-amber-500/10 rounded-lg">
                  <Zap size={20} className="text-amber-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-2">Search Tips</h3>
                  <ul className="text-sm text-audi-gray-400 space-y-1">
                    <li>• Use specific keywords like "NEV consumer behavior" for precise results</li>
                    <li>• Search by author name, study title, or topic tags</li>
                    <li>• Combine terms like "sustainability + premium segment" for focused results</li>
                  </ul>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchPage;
