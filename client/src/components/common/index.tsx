import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertCircle, CheckCircle, AlertTriangle, Info, Loader2 } from 'lucide-react';
import { cn } from '@/utils';

// Button
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ children, className, variant = 'primary', size = 'md', isLoading, leftIcon, rightIcon, disabled, ...props }) => {
  const variants = { primary: 'btn-primary', secondary: 'btn-secondary', ghost: 'btn-ghost', outline: 'btn-outline', danger: 'bg-red-600 text-white hover:bg-red-700' };
  const sizes = { sm: 'px-3 py-1.5 text-sm', md: 'px-4 py-2.5', lg: 'px-6 py-3 text-lg' };
  return (
    <button className={cn('btn', variants[variant], sizes[size], className)} disabled={disabled || isLoading} {...props}>
      {isLoading ? <Loader2 className="animate-spin" size={18} /> : leftIcon}
      {children}
      {!isLoading && rightIcon}
    </button>
  );
};

// Input
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> { label?: string; error?: string; leftIcon?: React.ReactNode; }

export const Input: React.FC<InputProps> = ({ label, error, leftIcon, className, ...props }) => (
  <div className="w-full">
    {label && <label className="block text-sm text-audi-gray-400 mb-2">{label}</label>}
    <div className="relative">
      {leftIcon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-audi-gray-500">{leftIcon}</span>}
      <input className={cn('input', leftIcon && 'pl-10', error && 'border-red-500', className)} {...props} />
    </div>
    {error && <p className="text-sm text-red-400 mt-1">{error}</p>}
  </div>
);

// Card
interface CardProps extends React.HTMLAttributes<HTMLDivElement> { hover?: boolean; glow?: boolean; }

export const Card: React.FC<CardProps> = ({ children, className, hover, glow, ...props }) => (
  <div className={cn('card p-4', hover && 'card-hover cursor-pointer', glow && 'card-glow', className)} {...props}>{children}</div>
);

// Badge
interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> { variant?: 'default' | 'success' | 'warning' | 'error' | 'info'; }

export const Badge: React.FC<BadgeProps> = ({ children, className, variant = 'default', ...props }) => {
  const variants = {
    default: 'bg-audi-gray-800 text-audi-gray-300 border-audi-gray-700',
    success: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    warning: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    error: 'bg-red-500/20 text-red-400 border-red-500/30',
    info: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  };
  return <span className={cn('badge', variants[variant], className)} {...props}>{children}</span>;
};

// Modal
interface ModalProps { isOpen: boolean; onClose: () => void; title?: string; children: React.ReactNode; size?: 'sm' | 'md' | 'lg' | 'xl'; }

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, size = 'md' }) => {
  const sizes = { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-lg', xl: 'max-w-xl' };
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
          <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className={cn('relative w-full bg-audi-gray-900 border border-audi-gray-800 rounded-2xl shadow-2xl', sizes[size])}>
            {title && <div className="flex items-center justify-between p-4 border-b border-audi-gray-800"><h3 className="text-lg font-semibold text-white">{title}</h3><button onClick={onClose} className="p-1 text-audi-gray-400 hover:text-white"><X size={20} /></button></div>}
            <div className="p-4">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// Avatar
interface AvatarProps { name: string; src?: string | null; size?: 'sm' | 'md' | 'lg'; }

export const Avatar: React.FC<AvatarProps> = ({ name, src, size = 'md' }) => {
  const sizes = { sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-14 h-14 text-lg' };
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  return src ? <img src={src} alt={name} className={cn('rounded-full object-cover', sizes[size])} /> : <div className={cn('rounded-full bg-gradient-to-br from-audi-red to-audi-red-dark flex items-center justify-center font-medium text-white', sizes[size])}>{initials}</div>;
};

// Spinner
export const Spinner: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const sizes = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' };
  return <div className={cn('animate-spin rounded-full border-2 border-audi-gray-700 border-t-audi-red', sizes[size])} />;
};

// Skeleton
export const Skeleton: React.FC<{ className?: string }> = ({ className }) => <div className={cn('skeleton', className)} />;

// Alert
interface AlertProps { type?: 'info' | 'success' | 'warning' | 'error'; children: React.ReactNode; className?: string; onClose?: () => void; }

export const Alert: React.FC<AlertProps> = ({ type = 'info', children, className, onClose }) => {
  const icons = { info: Info, success: CheckCircle, warning: AlertTriangle, error: AlertCircle };
  const styles = { info: 'bg-blue-500/10 border-blue-500/30 text-blue-400', success: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400', warning: 'bg-amber-500/10 border-amber-500/30 text-amber-400', error: 'bg-red-500/10 border-red-500/30 text-red-400' };
  const Icon = icons[type];
  return <div className={cn('flex items-start gap-3 p-4 rounded-lg border', styles[type], className)}><Icon size={20} className="flex-shrink-0 mt-0.5" /><div className="flex-1">{children}</div>{onClose && <button onClick={onClose} className="text-current opacity-60 hover:opacity-100"><X size={16} /></button>}</div>;
};

// Empty State
interface EmptyStateProps { icon?: React.ReactNode; title: string; description?: string; action?: React.ReactNode; }

export const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, description, action }) => (
  <div className="flex flex-col items-center justify-center py-12 text-center">
    {icon && <div className="text-audi-gray-600 mb-4">{icon}</div>}
    <h3 className="text-lg font-medium text-white mb-2">{title}</h3>
    {description && <p className="text-audi-gray-400 mb-6 max-w-sm">{description}</p>}
    {action}
  </div>
);
