import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Eye, Download, FileText, Users, ArrowUp, ArrowDown } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { fetchAnalyticsOverview, fetchStudyAnalytics } from '@/store';
import { cn, formatCompactNumber, formatCategoryLabel } from '@/utils';
import { Card, Spinner, Avatar } from '@/components/common';

const COLORS = ['#BB0A30', '#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#06B6D4', '#84CC16', '#EF4444'];

const Analytics: React.FC = () => {
  const dispatch = useAppDispatch();
  const { overview, studyAnalytics, isLoading } = useAppSelector(state => state.analytics);

  useEffect(() => {
    dispatch(fetchAnalyticsOverview());
    dispatch(fetchStudyAnalytics());
  }, [dispatch]);

  if (isLoading && !overview) {
    return <div className="flex items-center justify-center min-h-[60vh]"><Spinner size="lg" /></div>;
  }

  const stats = [
    { label: 'Total Studies', value: overview?.totalStudies || 0, icon: FileText, change: 12, trend: 'up' },
    { label: 'Total Views', value: overview?.totalViews || 0, icon: Eye, change: 24, trend: 'up' },
    { label: 'Downloads', value: overview?.totalDownloads || 0, icon: Download, change: 18, trend: 'up' },
    { label: 'Active Authors', value: overview?.totalAuthors || 0, icon: Users, change: 5, trend: 'up' },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-audi-gray-900 border border-audi-gray-700 rounded-lg p-3 shadow-xl">
          <p className="text-white font-medium mb-1">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {formatCompactNumber(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-audi-red/10 rounded-lg">
            <BarChart3 size={24} className="text-audi-red" />
          </div>
          <h1 className="text-2xl font-bold text-white">Analytics Dashboard</h1>
        </div>
        <p className="text-audi-gray-400">Track research performance and engagement metrics</p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <Card className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="p-2 bg-audi-gray-800 rounded-lg">
                  <stat.icon size={20} className="text-audi-red" />
                </div>
                <span className={cn('flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full', stat.trend === 'up' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400')}>
                  {stat.trend === 'up' ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                  {stat.change}%
                </span>
              </div>
              <p className="text-2xl font-bold text-white">{formatCompactNumber(stat.value)}</p>
              <p className="text-sm text-audi-gray-500 mt-1">{stat.label}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Engagement Over Time */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Engagement Over Time</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={studyAnalytics?.byMonth || []}>
                  <defs>
                    <linearGradient id="viewsGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#BB0A30" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#BB0A30" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="downloadsGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="month" tick={{ fill: '#737373', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#737373', fontSize: 12 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Area type="monotone" dataKey="views" name="Views" stroke="#BB0A30" fill="url(#viewsGradient)" strokeWidth={2} />
                  <Area type="monotone" dataKey="downloads" name="Downloads" stroke="#3B82F6" fill="url(#downloadsGradient)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>

        {/* Studies by Category */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Studies by Category</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={studyAnalytics?.byCategory || []}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="count"
                    nameKey="category"
                    label={({ category, percent }) => `${formatCategoryLabel(category)} ${(percent * 100).toFixed(0)}%`}
                    labelLine={{ stroke: '#525252' }}
                  >
                    {studyAnalytics?.byCategory.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Tables Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Top Studies */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Top Performing Studies</h3>
            <div className="space-y-4">
              {studyAnalytics?.topStudies.slice(0, 5).map((study, i) => (
                <div key={study.id} className="flex items-center gap-4">
                  <span className={cn('w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold', i === 0 ? 'bg-amber-500/20 text-amber-400' : i === 1 ? 'bg-gray-400/20 text-gray-400' : i === 2 ? 'bg-orange-700/20 text-orange-700' : 'bg-audi-gray-800 text-audi-gray-500')}>
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium truncate">{study.title}</p>
                    <div className="flex items-center gap-4 text-xs text-audi-gray-500 mt-1">
                      <span className="flex items-center gap-1"><Eye size={12} />{formatCompactNumber(study.views)}</span>
                      <span className="flex items-center gap-1"><Download size={12} />{formatCompactNumber(study.downloads)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Top Authors */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Top Contributors</h3>
            <div className="space-y-4">
              {studyAnalytics?.topAuthors.slice(0, 5).map((author, i) => (
                <div key={author.id} className="flex items-center gap-4">
                  <Avatar name={author.name} size="md" />
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium truncate">{author.name}</p>
                    <p className="text-sm text-audi-gray-500 truncate">{author.department}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold">{author.studyCount}</p>
                    <p className="text-xs text-audi-gray-500">studies</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Studies by Year */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Studies Published by Year</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={studyAnalytics?.byYear || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="year" tick={{ fill: '#737373', fontSize: 12 }} />
                <YAxis tick={{ fill: '#737373', fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" name="Studies" fill="#BB0A30" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default Analytics;
