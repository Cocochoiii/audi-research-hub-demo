import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { login, authActions } from '@/store';
import { cn } from '@/utils';
import { Input, Button, Alert } from '@/components/common';
import { AudiRings } from '@/components/common/Icons';

const demoCredentials = [
  { email: 'coco.choi@audi.com', password: 'Admin@123', role: 'Admin', name: 'Coco Choi' },
  { email: 'li.wei@audi.com', password: 'Research@123', role: 'Researcher', name: 'Dr. Li Wei' },
  { email: 'zhang.mei@audi.com', password: 'Analyst@123', role: 'Analyst', name: 'Zhang Mei' },
];

const Login: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isLoading, error, isAuthenticated } = useAppSelector(state => state.auth);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (isAuthenticated) navigate('/');
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    return () => { dispatch(authActions.clearError()); };
  }, [dispatch]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(login({ email, password }));
  };

  const handleDemoLogin = (cred: typeof demoCredentials[0]) => {
    setEmail(cred.email);
    setPassword(cred.password);
    dispatch(login({ email: cred.email, password: cred.password }));
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-3/5 relative bg-gradient-to-br from-audi-gray-900 via-audi-black to-audi-gray-900 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-audi-red/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-audi-red/5 rounded-full blur-3xl" />
          <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2260%22%20height%3D%2260%22%3E%3Cpath%20d%3D%22M0%200h60v60H0z%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M30%200v60M0%2030h60%22%20stroke%3D%22%23ffffff%22%20stroke-opacity%3D%22.02%22%2F%3E%3C%2Fsvg%3E')]" />
        </div>

        <div className="relative z-10 flex flex-col justify-center p-12 xl:p-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <div className="flex items-center gap-4 mb-12">
              <AudiRings size={32} className="text-audi-red rings-animate" />
              <span className="text-2xl font-bold text-white tracking-tight">AIR Research Hub</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <h1 className="text-5xl xl:text-6xl font-bold text-white leading-tight mb-6">
              Drive Innovation<br />
              Through <span className="text-gradient">Insights</span>
            </h1>
            <p className="text-xl text-audi-gray-400 max-w-lg mb-12">
              Access cutting-edge research, market trends, and consumer insights that power Audi's future.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="grid grid-cols-3 gap-6">
            {[
              { value: '500+', label: 'Research Studies' },
              { value: '50K+', label: 'Insights Generated' },
              { value: '200+', label: 'Active Researchers' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-audi-gray-500">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 bg-audi-black">
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-12">
            <AudiRings size={24} className="text-audi-red rings-animate" />
            <span className="text-xl font-bold text-white">AIR Research Hub</span>
          </div>

          <div className="text-center lg:text-left mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">Welcome back</h2>
            <p className="text-audi-gray-400">Sign in to access your research dashboard</p>
          </div>

          {error && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
              <Alert type="error" onClose={() => dispatch(authActions.clearError())}>{error}</Alert>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              type="email"
              label="Email Address"
              placeholder="you@audi.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              leftIcon={<Mail size={18} />}
              required
            />
            <div className="relative">
              <Input
                type={showPassword ? 'text' : 'password'}
                label="Password"
                placeholder="Enter your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                leftIcon={<Lock size={18} />}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[38px] text-audi-gray-500 hover:text-white"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-audi-gray-700 bg-audi-gray-900 text-audi-red focus:ring-audi-red" />
                <span className="text-sm text-audi-gray-400">Remember me</span>
              </label>
              <button type="button" className="text-sm text-audi-red hover:text-audi-red-light">
                Forgot password?
              </button>
            </div>

            <Button type="submit" variant="primary" className="w-full" isLoading={isLoading} rightIcon={<ArrowRight size={18} />}>
              Sign In
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-10 pt-8 border-t border-audi-gray-800">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={16} className="text-amber-400" />
              <span className="text-sm font-medium text-audi-gray-400">Demo Accounts</span>
            </div>
            <div className="space-y-2">
              {demoCredentials.map((cred, i) => (
                <button
                  key={i}
                  onClick={() => handleDemoLogin(cred)}
                  disabled={isLoading}
                  className="w-full flex items-center justify-between p-3 bg-audi-gray-900 hover:bg-audi-gray-800 border border-audi-gray-800 rounded-lg transition-colors group disabled:opacity-50"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      'w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold',
                      cred.role === 'Admin' ? 'bg-audi-red/20 text-audi-red' :
                      cred.role === 'Researcher' ? 'bg-blue-500/20 text-blue-400' :
                      'bg-emerald-500/20 text-emerald-400'
                    )}>
                      {cred.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-white">{cred.name}</p>
                      <p className="text-xs text-audi-gray-500">{cred.role}</p>
                    </div>
                  </div>
                  <ArrowRight size={16} className="text-audi-gray-600 group-hover:text-white transition-colors" />
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
