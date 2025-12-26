import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, Radar, ArrowUp, ArrowDown, Minus, Sparkles, Filter, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { fetchTrends, fetchTrendStats, trendsActions } from '@/store';
import { cn, getRingColor } from '@/utils';
import { Card, Badge, Button, Spinner, Modal } from '@/components/common';
import type { TrendItem, TrendRing, TrendQuadrant } from '@/types';

const rings: { value: TrendRing; label: string; description: string }[] = [
  { value: 'adopt', label: 'Adopt', description: 'Technologies we recommend strongly' },
  { value: 'trial', label: 'Trial', description: 'Worth pursuing in low-risk projects' },
  { value: 'assess', label: 'Assess', description: 'Worth exploring to understand impact' },
  { value: 'hold', label: 'Hold', description: 'Proceed with caution' },
];

const quadrants: { value: TrendQuadrant; label: string }[] = [
  { value: 'techniques', label: 'Techniques' },
  { value: 'platforms', label: 'Platforms' },
  { value: 'tools', label: 'Tools' },
  { value: 'languages', label: 'Languages & Frameworks' },
];

const TrendsPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items, stats, selectedTrend, isLoading } = useAppSelector(state => state.trends);
  const [selectedRing, setSelectedRing] = useState<TrendRing | null>(null);
  const [selectedQuadrant, setSelectedQuadrant] = useState<TrendQuadrant | null>(null);

  useEffect(() => {
    dispatch(fetchTrends({ ring: selectedRing || undefined, quadrant: selectedQuadrant || undefined }));
    dispatch(fetchTrendStats());
  }, [dispatch, selectedRing, selectedQuadrant]);

  const getMovementIcon = (movement: string) => {
    switch (movement) {
      case 'up': return <ArrowUp size={14} className="text-emerald-400" />;
      case 'down': return <ArrowDown size={14} className="text-red-400" />;
      case 'new': return <Sparkles size={14} className="text-amber-400" />;
      default: return <Minus size={14} className="text-audi-gray-500" />;
    }
  };

  const filteredItems = items.filter(item => {
    if (selectedRing && item.ring !== selectedRing) return false;
    if (selectedQuadrant && item.quadrant !== selectedQuadrant) return false;
    return true;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-audi-red/10 rounded-lg">
            <TrendingUp size={24} className="text-audi-red" />
          </div>
          <h1 className="text-2xl font-bold text-white">Technology Radar</h1>
        </div>
        <p className="text-audi-gray-400">Track emerging technologies and industry trends</p>
      </motion.div>

      {/* Stats Overview */}
      {stats && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            <Card className="p-4 text-center">
              <p className="text-3xl font-bold text-white">{stats.total}</p>
              <p className="text-sm text-audi-gray-500">Total Trends</p>
            </Card>
            {rings.map(ring => (
              <Card 
                key={ring.value} 
                className={cn('p-4 text-center cursor-pointer transition-all', selectedRing === ring.value && 'ring-2')}
                style={{ borderColor: selectedRing === ring.value ? getRingColor(ring.value) : undefined }}
                onClick={() => setSelectedRing(selectedRing === ring.value ? null : ring.value)}
              >
                <p className="text-3xl font-bold" style={{ color: getRingColor(ring.value) }}>{stats.byRing[ring.value] || 0}</p>
                <p className="text-sm text-audi-gray-500">{ring.label}</p>
              </Card>
            ))}
          </div>
        </motion.div>
      )}

      {/* Radar Visualization */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Card className="p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Radar size={24} className="text-audi-red" />
              <h2 className="text-xl font-semibold text-white">Trend Radar</h2>
            </div>
            <div className="flex items-center gap-2">
              {(selectedRing || selectedQuadrant) && (
                <Button variant="ghost" size="sm" onClick={() => { setSelectedRing(null); setSelectedQuadrant(null); }} leftIcon={<X size={14} />}>
                  Clear Filters
                </Button>
              )}
            </div>
          </div>

          {/* Radar Visual */}
          <div className="relative w-full max-w-2xl mx-auto aspect-square">
            {/* Rings */}
            {[1, 2, 3, 4].map(i => (
              <div 
                key={i} 
                className="absolute rounded-full border border-audi-gray-800"
                style={{
                  width: `${i * 25}%`,
                  height: `${i * 25}%`,
                  top: `${50 - i * 12.5}%`,
                  left: `${50 - i * 12.5}%`,
                }}
              />
            ))}
            
            {/* Quadrant Lines */}
            <div className="absolute top-0 left-1/2 w-px h-full bg-audi-gray-800" />
            <div className="absolute top-1/2 left-0 w-full h-px bg-audi-gray-800" />
            
            {/* Ring Labels */}
            {rings.map((ring, i) => (
              <div 
                key={ring.value}
                className="absolute text-xs font-medium"
                style={{
                  top: `${50 - (i + 1) * 12.5 + 2}%`,
                  left: '52%',
                  color: getRingColor(ring.value),
                }}
              >
                {ring.label}
              </div>
            ))}

            {/* Quadrant Labels */}
            <div className="absolute top-2 left-1/4 text-xs text-audi-gray-500 font-medium">Techniques</div>
            <div className="absolute top-2 right-1/4 text-xs text-audi-gray-500 font-medium">Platforms</div>
            <div className="absolute bottom-2 left-1/4 text-xs text-audi-gray-500 font-medium">Tools</div>
            <div className="absolute bottom-2 right-1/4 text-xs text-audi-gray-500 font-medium">Languages</div>

            {/* Trend Dots */}
            {filteredItems.map((trend, i) => {
              const ringIndex = rings.findIndex(r => r.value === trend.ring);
              const quadrantIndex = quadrants.findIndex(q => q.value === trend.quadrant);
              const distance = 12.5 + ringIndex * 12.5 + Math.random() * 8;
              const baseAngle = quadrantIndex * 90 + 45;
              const angle = (baseAngle + (Math.random() - 0.5) * 60) * Math.PI / 180;
              const x = 50 + Math.cos(angle) * distance;
              const y = 50 - Math.sin(angle) * distance;

              return (
                <motion.button
                  key={trend.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className={cn(
                    'absolute w-3 h-3 rounded-full cursor-pointer hover:scale-150 transition-transform z-10',
                    trend.isNew && 'animate-pulse'
                  )}
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    transform: 'translate(-50%, -50%)',
                    backgroundColor: getRingColor(trend.ring),
                  }}
                  onClick={() => dispatch(trendsActions.setSelectedTrend(trend))}
                  title={trend.name}
                />
              );
            })}
          </div>
        </Card>
      </motion.div>

      {/* Filters & List */}
      <div className="grid lg:grid-cols-4 gap-6">
        {/* Filters */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
          <Card className="p-6 sticky top-24">
            <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
              <Filter size={18} />
              Filters
            </h3>
            
            <div className="space-y-6">
              <div>
                <p className="text-sm text-audi-gray-400 mb-3">Ring</p>
                <div className="space-y-2">
                  {rings.map(ring => (
                    <button
                      key={ring.value}
                      onClick={() => setSelectedRing(selectedRing === ring.value ? null : ring.value)}
                      className={cn(
                        'w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors',
                        selectedRing === ring.value ? 'bg-audi-gray-800' : 'hover:bg-audi-gray-800/50'
                      )}
                    >
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: getRingColor(ring.value) }} />
                      <span className="text-sm text-white">{ring.label}</span>
                      <span className="ml-auto text-xs text-audi-gray-500">{stats?.byRing[ring.value] || 0}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm text-audi-gray-400 mb-3">Quadrant</p>
                <div className="space-y-2">
                  {quadrants.map(quadrant => (
                    <button
                      key={quadrant.value}
                      onClick={() => setSelectedQuadrant(selectedQuadrant === quadrant.value ? null : quadrant.value)}
                      className={cn(
                        'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
                        selectedQuadrant === quadrant.value ? 'bg-audi-red text-white' : 'text-audi-gray-300 hover:bg-audi-gray-800'
                      )}
                    >
                      {quadrant.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Trends List */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="lg:col-span-3">
          <Card className="p-6">
            <h3 className="font-semibold text-white mb-4">{filteredItems.length} Trends</h3>
            {isLoading ? (
              <div className="flex justify-center py-8"><Spinner /></div>
            ) : (
              <div className="space-y-3">
                {filteredItems.map((trend, i) => (
                  <motion.div
                    key={trend.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="flex items-center gap-4 p-4 bg-audi-gray-800/50 rounded-xl hover:bg-audi-gray-800 transition-colors cursor-pointer"
                    onClick={() => dispatch(trendsActions.setSelectedTrend(trend))}
                  >
                    <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: getRingColor(trend.ring) }} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-white">{trend.name}</span>
                        {trend.isNew && <Badge variant="warning" className="text-xs">New</Badge>}
                      </div>
                      <p className="text-sm text-audi-gray-500 truncate">{trend.description}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      {getMovementIcon(trend.movement)}
                      <Badge className="bg-audi-gray-800 text-audi-gray-400">{trend.quadrant}</Badge>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </Card>
        </motion.div>
      </div>

      {/* Trend Detail Modal */}
      <Modal isOpen={!!selectedTrend} onClose={() => dispatch(trendsActions.setSelectedTrend(null))} title={selectedTrend?.name} size="lg">
        {selectedTrend && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: getRingColor(selectedTrend.ring) }} />
              <Badge>{selectedTrend.ring}</Badge>
              <Badge className="bg-audi-gray-800">{selectedTrend.quadrant}</Badge>
              {selectedTrend.isNew && <Badge variant="warning">New</Badge>}
            </div>
            <p className="text-audi-gray-300">{selectedTrend.description}</p>
            {selectedTrend.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-4 border-t border-audi-gray-800">
                {selectedTrend.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-audi-gray-800 rounded text-xs text-audi-gray-400">{tag}</span>
                ))}
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default TrendsPage;
