import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { fetchProfile } from '@/store';
import { Layout } from '@/components/layout/Layout';
import { Spinner } from '@/components/common';
import { AudiRings } from '@/components/common/Icons';

// Lazy load pages for code splitting
const Dashboard = lazy(() => import('@/pages/Dashboard'));
const Library = lazy(() => import('@/pages/Library'));
const Search = lazy(() => import('@/pages/Search'));
const StudyDetail = lazy(() => import('@/pages/StudyDetail'));
const Analytics = lazy(() => import('@/pages/Analytics'));
const Trends = lazy(() => import('@/pages/Trends'));
const Login = lazy(() => import('@/pages/Login'));
const Settings = lazy(() => import('@/pages/Settings'));
const NotFound = lazy(() => import('@/pages/NotFound'));

// Page loader component
const PageLoader: React.FC = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="text-center">
      <AudiRings size={40} className="text-audi-red rings-animate mx-auto mb-4" />
      <p className="text-audi-gray-500">Loading...</p>
    </div>
  </div>
);

// Protected route wrapper
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAppSelector(state => state.auth);

  if (isLoading) {
    return <PageLoader />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

// Page transition wrapper
const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.2 }}
  >
    {children}
  </motion.div>
);

// Auth initializer
const AuthInitializer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAppSelector(state => state.auth);

  useEffect(() => {
    const token = localStorage.getItem('air_access_token');
    if (token && !isAuthenticated) {
      dispatch(fetchProfile());
    }
  }, [dispatch, isAuthenticated]);

  useEffect(() => {
    // Remove initial loader
    const loader = document.getElementById('initial-loader');
    if (loader) {
      loader.style.opacity = '0';
      setTimeout(() => loader.remove(), 300);
    }
  }, []);

  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthInitializer>
        <Suspense fallback={<PageLoader />}>
          <AnimatePresence mode="wait">
            <Routes>
              {/* Public route */}
              <Route path="/login" element={
                <PageTransition>
                  <Login />
                </PageTransition>
              } />

              {/* Protected routes */}
              <Route path="/" element={
                <ProtectedRoute>
                  <Layout>
                    <PageTransition>
                      <Dashboard />
                    </PageTransition>
                  </Layout>
                </ProtectedRoute>
              } />

              <Route path="/library" element={
                <ProtectedRoute>
                  <Layout>
                    <PageTransition>
                      <Library />
                    </PageTransition>
                  </Layout>
                </ProtectedRoute>
              } />

              <Route path="/search" element={
                <ProtectedRoute>
                  <Layout>
                    <PageTransition>
                      <Search />
                    </PageTransition>
                  </Layout>
                </ProtectedRoute>
              } />

              <Route path="/study/:id" element={
                <ProtectedRoute>
                  <Layout>
                    <PageTransition>
                      <StudyDetail />
                    </PageTransition>
                  </Layout>
                </ProtectedRoute>
              } />

              <Route path="/analytics" element={
                <ProtectedRoute>
                  <Layout>
                    <PageTransition>
                      <Analytics />
                    </PageTransition>
                  </Layout>
                </ProtectedRoute>
              } />

              <Route path="/trends" element={
                <ProtectedRoute>
                  <Layout>
                    <PageTransition>
                      <Trends />
                    </PageTransition>
                  </Layout>
                </ProtectedRoute>
              } />

              <Route path="/settings" element={
                <ProtectedRoute>
                  <Layout>
                    <PageTransition>
                      <Settings />
                    </PageTransition>
                  </Layout>
                </ProtectedRoute>
              } />

              {/* 404 */}
              <Route path="*" element={
                <PageTransition>
                  <NotFound />
                </PageTransition>
              } />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </AuthInitializer>
    </BrowserRouter>
  );
};

export default App;
