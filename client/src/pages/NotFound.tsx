import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, Search } from 'lucide-react';
import { Button } from '@/components/common';
import { AudiRings } from '@/components/common/Icons';

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-audi-black flex items-center justify-center p-6">
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative mb-8"
        >
          <div className="absolute inset-0 bg-audi-red/10 blur-3xl rounded-full" />
          <div className="relative">
            <AudiRings size={60} className="text-audi-red rings-animate mx-auto" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="relative mb-4">
            <h1 className="text-[150px] lg:text-[200px] font-bold text-audi-gray-900 leading-none select-none">
              404
            </h1>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-6xl lg:text-8xl font-bold text-gradient">404</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-white mb-3">Page Not Found</h2>
          <p className="text-audi-gray-400 max-w-md mx-auto mb-8">
            The page you're looking for doesn't exist or has been moved. 
            Let's get you back on track.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button variant="primary" onClick={() => navigate('/')} leftIcon={<Home size={18} />}>
            Go to Dashboard
          </Button>
          <Button variant="secondary" onClick={() => navigate('/library')} leftIcon={<Search size={18} />}>
            Browse Library
          </Button>
          <Button variant="ghost" onClick={() => navigate(-1)} leftIcon={<ArrowLeft size={18} />}>
            Go Back
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 pt-8 border-t border-audi-gray-800"
        >
          <p className="text-sm text-audi-gray-600">
            Need help? Contact{' '}
            <a href="mailto:support@audi.com" className="text-audi-red hover:text-audi-red-light">
              support@audi.com
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
