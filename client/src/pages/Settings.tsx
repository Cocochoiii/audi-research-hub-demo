import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Bell, Lock, Palette, Globe, Camera, Check, Shield, Moon, Sun, Monitor } from 'lucide-react';
import { useAppSelector } from '@/hooks';
import { cn } from '@/utils';
import { Card, Input, Button, Badge, Alert, Avatar } from '@/components/common';

const tabs = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Lock },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'language', label: 'Language', icon: Globe },
];

const Settings: React.FC = () => {
  const { user } = useAppSelector(state => state.auth);
  const [activeTab, setActiveTab] = useState('profile');
  const [saved, setSaved] = useState(false);
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    department: user?.department || '',
    title: user?.title || '',
  });

  const [notifications, setNotifications] = useState({
    emailUpdates: true,
    newStudies: true,
    trendAlerts: true,
    weeklyDigest: false,
  });

  const [appearance, setAppearance] = useState({
    theme: 'dark',
    sidebarCollapsed: false,
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case 'admin': return 'error';
      case 'researcher': return 'info';
      case 'analyst': return 'success';
      default: return 'default';
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-2">Settings</h1>
        <p className="text-audi-gray-400">Manage your account preferences and settings</p>
      </motion.div>

      {saved && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <Alert type="success" onClose={() => setSaved(false)}>
            <div className="flex items-center gap-2">
              <Check size={16} />
              Settings saved successfully
            </div>
          </Alert>
        </motion.div>
      )}

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Sidebar Navigation */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <Card className="p-2">
            <nav className="space-y-1">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors',
                    activeTab === tab.id
                      ? 'bg-audi-red text-white'
                      : 'text-audi-gray-400 hover:bg-audi-gray-800 hover:text-white'
                  )}
                >
                  <tab.icon size={18} />
                  <span className="font-medium">{tab.label}</span>
                </button>
              ))}
            </nav>
          </Card>
        </motion.div>

        {/* Content Area */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-3">
          <Card className="p-6">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Profile Information</h3>
                  <p className="text-sm text-audi-gray-500">Update your personal details</p>
                </div>

                <div className="flex items-center gap-6 pb-6 border-b border-audi-gray-800">
                  <div className="relative">
                    <Avatar name={user?.name || 'User'} size="lg" />
                    <button className="absolute -bottom-1 -right-1 p-2 bg-audi-red rounded-full text-white hover:bg-audi-red-light transition-colors">
                      <Camera size={14} />
                    </button>
                  </div>
                  <div>
                    <p className="font-medium text-white">{user?.name}</p>
                    <p className="text-sm text-audi-gray-500">{user?.email}</p>
                    <Badge variant={getRoleBadgeVariant(user?.role || '')} className="mt-2 capitalize">
                      {user?.role}
                    </Badge>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <Input
                    label="Full Name"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    disabled
                  />
                  <Input
                    label="Department"
                    value={formData.department}
                    onChange={e => setFormData({ ...formData, department: e.target.value })}
                  />
                  <Input
                    label="Job Title"
                    value={formData.title}
                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>

                <div className="flex justify-end">
                  <Button variant="primary" onClick={handleSave}>Save Changes</Button>
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Notification Preferences</h3>
                  <p className="text-sm text-audi-gray-500">Choose what updates you want to receive</p>
                </div>

                <div className="space-y-4">
                  {[
                    { key: 'emailUpdates', label: 'Email Updates', description: 'Receive important updates via email' },
                    { key: 'newStudies', label: 'New Studies', description: 'Get notified when new studies are published' },
                    { key: 'trendAlerts', label: 'Trend Alerts', description: 'Receive alerts about emerging trends' },
                    { key: 'weeklyDigest', label: 'Weekly Digest', description: 'Get a weekly summary of research activities' },
                  ].map(item => (
                    <div key={item.key} className="flex items-center justify-between p-4 bg-audi-gray-800/50 rounded-xl">
                      <div>
                        <p className="font-medium text-white">{item.label}</p>
                        <p className="text-sm text-audi-gray-500">{item.description}</p>
                      </div>
                      <button
                        onClick={() => setNotifications({ ...notifications, [item.key]: !notifications[item.key as keyof typeof notifications] })}
                        className={cn(
                          'relative w-12 h-6 rounded-full transition-colors',
                          notifications[item.key as keyof typeof notifications] ? 'bg-audi-red' : 'bg-audi-gray-700'
                        )}
                      >
                        <div className={cn(
                          'absolute top-1 w-4 h-4 rounded-full bg-white transition-transform',
                          notifications[item.key as keyof typeof notifications] ? 'translate-x-7' : 'translate-x-1'
                        )} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end">
                  <Button variant="primary" onClick={handleSave}>Save Preferences</Button>
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Security Settings</h3>
                  <p className="text-sm text-audi-gray-500">Manage your account security</p>
                </div>

                <div className="p-4 bg-audi-gray-800/50 rounded-xl">
                  <h4 className="font-medium text-white mb-4">Change Password</h4>
                  <div className="space-y-4">
                    <Input type="password" label="Current Password" placeholder="Enter current password" />
                    <Input type="password" label="New Password" placeholder="Enter new password" />
                    <Input type="password" label="Confirm New Password" placeholder="Confirm new password" />
                  </div>
                  <Button variant="primary" className="mt-4">Update Password</Button>
                </div>

                <div className="p-4 bg-audi-gray-800/50 rounded-xl">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <Shield size={18} className="text-emerald-400" />
                        <h4 className="font-medium text-white">Two-Factor Authentication</h4>
                      </div>
                      <p className="text-sm text-audi-gray-500 mt-1">Add an extra layer of security to your account</p>
                    </div>
                    <Button variant="secondary">Enable 2FA</Button>
                  </div>
                </div>
              </div>
            )}

            {/* Appearance Tab */}
            {activeTab === 'appearance' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Appearance</h3>
                  <p className="text-sm text-audi-gray-500">Customize how the app looks</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-audi-gray-400 mb-3">Theme</label>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { value: 'dark', label: 'Dark', icon: Moon },
                      { value: 'light', label: 'Light', icon: Sun },
                      { value: 'system', label: 'System', icon: Monitor },
                    ].map(theme => (
                      <button
                        key={theme.value}
                        onClick={() => setAppearance({ ...appearance, theme: theme.value })}
                        className={cn(
                          'p-4 rounded-xl border-2 transition-all',
                          appearance.theme === theme.value
                            ? 'border-audi-red bg-audi-red/10'
                            : 'border-audi-gray-700 hover:border-audi-gray-600'
                        )}
                      >
                        <theme.icon size={24} className={cn('mx-auto mb-2', appearance.theme === theme.value ? 'text-audi-red' : 'text-audi-gray-400')} />
                        <p className="text-sm font-medium text-white">{theme.label}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-audi-gray-800/50 rounded-xl">
                  <div>
                    <p className="font-medium text-white">Collapsed Sidebar</p>
                    <p className="text-sm text-audi-gray-500">Show only icons in the navigation</p>
                  </div>
                  <button
                    onClick={() => setAppearance({ ...appearance, sidebarCollapsed: !appearance.sidebarCollapsed })}
                    className={cn(
                      'relative w-12 h-6 rounded-full transition-colors',
                      appearance.sidebarCollapsed ? 'bg-audi-red' : 'bg-audi-gray-700'
                    )}
                  >
                    <div className={cn(
                      'absolute top-1 w-4 h-4 rounded-full bg-white transition-transform',
                      appearance.sidebarCollapsed ? 'translate-x-7' : 'translate-x-1'
                    )} />
                  </button>
                </div>

                <div className="flex justify-end">
                  <Button variant="primary" onClick={handleSave}>Save Preferences</Button>
                </div>
              </div>
            )}

            {/* Language Tab */}
            {activeTab === 'language' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Language & Region</h3>
                  <p className="text-sm text-audi-gray-500">Set your preferred language and regional settings</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-audi-gray-400 mb-2">Language</label>
                    <select className="w-full px-4 py-2.5 bg-audi-gray-900 border border-audi-gray-700 rounded-lg text-white">
                      <option value="en">English (US)</option>
                      <option value="de">Deutsch</option>
                      <option value="zh">中文</option>
                      <option value="ja">日本語</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-audi-gray-400 mb-2">Timezone</label>
                    <select className="w-full px-4 py-2.5 bg-audi-gray-900 border border-audi-gray-700 rounded-lg text-white">
                      <option value="UTC">UTC (Coordinated Universal Time)</option>
                      <option value="America/New_York">Eastern Time (US & Canada)</option>
                      <option value="Europe/Berlin">Central European Time</option>
                      <option value="Asia/Shanghai">China Standard Time</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-audi-gray-400 mb-2">Date Format</label>
                    <select className="w-full px-4 py-2.5 bg-audi-gray-900 border border-audi-gray-700 rounded-lg text-white">
                      <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                      <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                      <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button variant="primary" onClick={handleSave}>Save Settings</Button>
                </div>
              </div>
            )}
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Settings;
