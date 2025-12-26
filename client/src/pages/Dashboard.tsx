import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, TrendingUp, Eye, Download, ArrowRight, Clock, Star, Zap, Activity, Users } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { fetchFeaturedStudies, fetchRecentStudies, fetchAnalyticsOverview, fetchTrendStats } from '@/store';
import { cn, formatCompactNumber } from '@/utils';
import { Card, Spinner, Badge } from '@/components/common';
import { StudyCard } from '@/components/study/StudyCard';
import { AudiRings } from '@/components/common/Icons';

const Dashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const { featured, recent, isLoading } = useAppSelector(state => state.studies);
  const { overview } = useAppSelector(state => state.analytics);
  const { stats: trendStats } = useAppSelector(state => state.trends);
  const { user } = useAppSelector(state => state.auth);

  useEffect(() => {
    dispatch(fetchFeaturedStudies());
    dispatch(fetchRecentStudies(5));
    dispatch(fetchAnalyticsOverview());
    dispatch(fetchTrendStats());
  }, [dispatch]);

  const stats = [
    { label: 'Total Studies', value: overview?.totalStudies || 0, icon: FileText, gradient: 'from-blue-500 to-cyan-500', bg: 'bg-blue-500/10' },
    { label: 'Active Projects', value: overview?.activeProjects || 0, icon: Activity, gradient: 'from-amber-500 to-orange-500', bg: 'bg-amber-500/10' },
    { label: 'Total Views', value: overview?.totalViews || 0, icon: Eye, gradient: 'from-emerald-500 to-teal-500', bg: 'bg-emerald-500/10' },
    { label: 'Downloads', value: overview?.totalDownloads || 0, icon: Download, gradient: 'from-purple-500 to-pink-500', bg: 'bg-purple-500/10' },
  ];

  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-audi-gray-900 via-audi-gray-900 to-audi-gray-800 border border-audi-gray-800">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-audi-red/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-audi-red/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5">
            <AudiRings size={200} className="text-white" />
          </div>
        </div>
        <div className="relative p-8 lg:p-12">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                <Badge className="bg-audi-red/20 text-audi-red border-audi-red/30 mb-4">AIR Research Hub</Badge>
              </motion.div>
              <motion.h1 initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="text-3xl lg:text-4xl font-bold text-white mb-3">
                {getGreeting()}, <span className="text-gradient">{user?.name?.split(' ')[0] || 'Researcher'}</span>
              </motion.h1>
              <motion.p initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="text-audi-gray-400 text-lg max-w-xl">
                Discover insights that drive innovation. Access cutting-edge research and trends from Audi Innovation Research.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="flex flex-wrap gap-3 mt-8">
                <Link to="/library" className="btn btn-primary shadow-lg shadow-audi-red/25">
                  <FileText size={18} /> Explore Library
                </Link>
                <Link to="/search" className="btn btn-secondary">
                  <Zap size={18} /> Quick Search
                </Link>
              </motion.div>
            </div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }} className="hidden lg:block">
              <div className="relative">
                <div className="w-48 h-48 rounded-full bg-gradient-to-br from-audi-red/20 to-transparent flex items-center justify-center">
                  <div className="w-36 h-36 rounded-full bg-gradient-to-br from-audi-red/30 to-transparent flex items-center justify-center">
                    <AudiRings size={60} className="text-audi-red rings-animate" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.1 }}>
            <Card className="p-6 h-full relative overflow-hidden group hover:border-audi-gray-700 transition-all">
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-audi-gray-800/50 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className={cn('inline-flex p-3 rounded-xl mb-4', stat.bg)}>
                  <stat.icon size={24} className={cn('bg-gradient-to-r bg-clip-text', stat.gradient)} style={{ color: 'transparent', backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))` }} />
                  <stat.icon size={24} className="absolute opacity-100" style={{ color: stat.gradient.includes('blue') ? '#3B82F6' : stat.gradient.includes('amber') ? '#F59E0B' : stat.gradient.includes('emerald') ? '#10B981' : '#A855F7' }} />
                </div>
                <p className="text-3xl font-bold text-white mb-1">{formatCompactNumber(stat.value)}</p>
                <p className="text-sm text-audi-gray-500">{stat.label}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Featured Research */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-white flex items-center gap-2">
              <Star size={20} className="text-amber-400" />
              Featured Research
            </h2>
            <p className="text-sm text-audi-gray-500 mt-1">Highlighted studies and key findings</p>
          </div>
          <Link to="/library?featured=true" className="text-sm text-audi-red hover:text-audi-red-light flex items-center gap-1 group">
            View all <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        {isLoading ? (
          <div className="flex justify-center py-12"><Spinner size="lg" /></div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.slice(0, 3).map((study, i) => (
              <motion.div key={study.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <StudyCard study={study} variant="featured" />
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Recent Updates & Trends Overview */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <Clock size={18} className="text-audi-gray-400" />
              Recent Updates
            </h2>
            <Link to="/library?sort=updatedAt" className="text-sm text-audi-red hover:text-audi-red-light flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <Card className="divide-y divide-audi-gray-800">
            {recent.map(study => (
              <StudyCard key={study.id} study={study} variant="compact" />
            ))}
          </Card>
        </div>
        
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <TrendingUp size={18} className="text-audi-red" />
              Trend Radar
            </h2>
            <Link to="/trends" className="text-sm text-audi-red hover:text-audi-red-light flex items-center gap-1">
              Explore <ArrowRight size={14} />
            </Link>
          </div>
          <Card className="p-6">
            <div className="space-y-4">
              {trendStats && (
                <>
                  <div className="flex items-center justify-between p-3 bg-emerald-500/10 rounded-lg">
                    <span className="text-sm text-emerald-400">Adopt</span>
                    <span className="text-lg font-bold text-emerald-400">{trendStats.byRing.adopt || 0}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-500/10 rounded-lg">
                    <span className="text-sm text-blue-400">Trial</span>
                    <span className="text-lg font-bold text-blue-400">{trendStats.byRing.trial || 0}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-amber-500/10 rounded-lg">
                    <span className="text-sm text-amber-400">Assess</span>
                    <span className="text-lg font-bold text-amber-400">{trendStats.byRing.assess || 0}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-red-500/10 rounded-lg">
                    <span className="text-sm text-red-400">Hold</span>
                    <span className="text-lg font-bold text-red-400">{trendStats.byRing.hold || 0}</span>
                  </div>
                </>
              )}
            </div>
            <div className="mt-4 pt-4 border-t border-audi-gray-800">
              <div className="flex items-center justify-between text-sm">
                <span className="text-audi-gray-500">Total Trends</span>
                <span className="text-white font-medium">{trendStats?.total || 0}</span>
              </div>
              <div className="flex items-center justify-between text-sm mt-2">
                <span className="text-audi-gray-500">New This Quarter</span>
                <Badge variant="success">{trendStats?.newCount || 0} new</Badge>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
