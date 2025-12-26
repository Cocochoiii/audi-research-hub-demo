import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Library, Search, TrendingUp, BarChart3, Settings, LogOut, Menu, X, Bell, ChevronLeft, ChevronRight, User } from 'lucide-react';
import { useAppSelector, useAppDispatch, useIsMobile } from '@/hooks';
import { logout } from '@/store';
import { cn } from '@/utils';
import { Avatar } from '@/components/common';
import { AudiRings } from '@/components/common/Icons';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/library', label: 'Library', icon: Library },
  { path: '/search', label: 'Search', icon: Search },
  { path: '/trends', label: 'Trends', icon: TrendingUp },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector(state => state.auth);
  const isMobile = useIsMobile();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = () => { dispatch(logout()); navigate('/login'); };

  const Sidebar = () => (
    <aside className={cn('fixed left-0 top-0 h-full bg-audi-gray-900/95 backdrop-blur-xl border-r border-audi-gray-800 z-40 transition-all duration-300', collapsed ? 'w-20' : 'w-64', isMobile && !sidebarOpen && '-translate-x-full')}>
      <div className="flex flex-col h-full">
        <div className={cn('flex items-center gap-3 p-4 border-b border-audi-gray-800', collapsed && 'justify-center')}>
          <AudiRings size={24} className="text-audi-red rings-animate flex-shrink-0" />
          {!collapsed && <span className="font-semibold text-white">AIR Research</span>}
        </div>
        
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map(item => {
            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
            return (
              <Link key={item.path} to={item.path} onClick={() => isMobile && setSidebarOpen(false)} className={cn('flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all', isActive ? 'bg-audi-red/10 text-audi-red' : 'text-audi-gray-400 hover:bg-audi-gray-800 hover:text-white', collapsed && 'justify-center')}>
                <item.icon size={20} />
                {!collapsed && <span className="font-medium">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-audi-gray-800">
          <Link to="/settings" onClick={() => isMobile && setSidebarOpen(false)} className={cn('flex items-center gap-3 px-3 py-2.5 rounded-lg text-audi-gray-400 hover:bg-audi-gray-800 hover:text-white', collapsed && 'justify-center')}>
            <Settings size={20} />
            {!collapsed && <span>Settings</span>}
          </Link>
          <button onClick={handleLogout} className={cn('w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-audi-gray-400 hover:bg-red-500/10 hover:text-red-400', collapsed && 'justify-center')}>
            <LogOut size={20} />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>

        {!isMobile && (
          <button onClick={() => setCollapsed(!collapsed)} className="absolute -right-3 top-20 w-6 h-6 bg-audi-gray-800 border border-audi-gray-700 rounded-full flex items-center justify-center text-audi-gray-400 hover:text-white">
            {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
        )}
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-audi-black">
      <Sidebar />
      
      {isMobile && sidebarOpen && <div className="fixed inset-0 bg-black/50 z-30" onClick={() => setSidebarOpen(false)} />}

      <div className={cn('transition-all duration-300', collapsed ? 'lg:ml-20' : 'lg:ml-64')}>
        <header className="sticky top-0 z-20 h-16 bg-audi-black/80 backdrop-blur-xl border-b border-audi-gray-800 px-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {isMobile && <button onClick={() => setSidebarOpen(true)} className="p-2 text-audi-gray-400 hover:text-white"><Menu size={24} /></button>}
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 text-audi-gray-400 hover:text-white relative"><Bell size={20} /><span className="absolute top-1 right-1 w-2 h-2 bg-audi-red rounded-full" /></button>
            <div className="relative">
              <button onClick={() => setShowUserMenu(!showUserMenu)} className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-audi-gray-800">
                <Avatar name={user?.name || 'User'} size="sm" />
                {!isMobile && <span className="text-sm font-medium text-white">{user?.name}</span>}
              </button>
              <AnimatePresence>
                {showUserMenu && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute right-0 top-full mt-2 w-48 bg-audi-gray-900 border border-audi-gray-800 rounded-lg shadow-xl overflow-hidden">
                    <div className="p-3 border-b border-audi-gray-800">
                      <p className="text-sm font-medium text-white">{user?.name}</p>
                      <p className="text-xs text-audi-gray-500">{user?.email}</p>
                    </div>
                    <div className="p-1">
                      <Link to="/settings" onClick={() => setShowUserMenu(false)} className="flex items-center gap-2 px-3 py-2 text-sm text-audi-gray-400 hover:bg-audi-gray-800 hover:text-white rounded"><User size={16} />Profile</Link>
                      <button onClick={handleLogout} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded"><LogOut size={16} />Logout</button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
};
