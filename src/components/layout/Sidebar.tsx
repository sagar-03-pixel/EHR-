import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  FileText,
  BrainCircuit,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Activity,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { CURRENT_USER } from '@/lib/mock-data';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/patients', label: 'Patients', icon: Users },
  { to: '/records', label: 'Medical Records', icon: FileText },
  { to: '/ai-prediction', label: 'AI Prediction', icon: BrainCircuit },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/settings', label: 'Settings', icon: Settings }
];

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onMobileClose }) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const sidebarContent = (
    <aside
      className={cn(
        'flex flex-col h-full bg-surface dark:bg-surface-dark border-r border-border dark:border-border-dark transition-all duration-300',
        collapsed ? 'w-[80px]' : 'w-[260px]'
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-border dark:border-border-dark">
        <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-primary-500 flex items-center justify-center shadow-lg shadow-primary-500/25">
          <Activity className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="overflow-hidden">
            <h2 className="text-sm font-bold text-text-primary dark:text-text-primary-dark whitespace-nowrap">Aetheria EHR</h2>
            <p className="text-[10px] text-text-secondary dark:text-text-secondary-dark whitespace-nowrap">AI Health Platform</p>
          </motion.div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname.startsWith(item.to);
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onMobileClose}
              className="relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors group"
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 bg-primary-500/10 dark:bg-primary-500/20 rounded-xl"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <Icon
                className={cn(
                  'w-5 h-5 flex-shrink-0 relative z-10 transition-colors',
                  isActive ? 'text-primary-600 dark:text-primary-400' : 'text-text-secondary dark:text-text-secondary-dark group-hover:text-primary-500'
                )}
              />
              {!collapsed && (
                <span
                  className={cn(
                    'relative z-10 whitespace-nowrap transition-colors',
                    isActive ? 'text-primary-700 dark:text-primary-300 font-semibold' : 'text-text-secondary dark:text-text-secondary-dark group-hover:text-text-primary dark:group-hover:text-text-primary-dark'
                  )}
                >
                  {item.label}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* User Profile + Collapse */}
      <div className="px-3 py-4 border-t border-border dark:border-border-dark space-y-2">
        {!collapsed && (
          <div className="flex items-center gap-3 px-3 py-2">
            <img src={CURRENT_USER.avatar} alt="" className="w-8 h-8 rounded-full object-cover ring-2 ring-primary-500/20" />
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-text-primary dark:text-text-primary-dark truncate">{CURRENT_USER.name}</p>
              <p className="text-[10px] text-text-secondary dark:text-text-secondary-dark truncate">{CURRENT_USER.role}</p>
            </div>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="hidden lg:flex w-full items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-text-secondary dark:text-text-secondary-dark hover:bg-background dark:hover:bg-background-dark transition-colors"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <><ChevronLeft className="w-4 h-4" /> Collapse</>}
        </button>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block fixed left-0 top-0 bottom-0 z-40">{sidebarContent}</div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onMobileClose}
              className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="lg:hidden fixed left-0 top-0 bottom-0 z-50"
            >
              <button
                onClick={onMobileClose}
                aria-label="Close menu"
                className="absolute top-4 right-[-44px] p-2 rounded-lg bg-surface dark:bg-surface-dark border border-border dark:border-border-dark shadow-soft"
              >
                <X className="w-5 h-5" />
              </button>
              {sidebarContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export const useSidebarWidth = () => {
  return { desktop: 'lg:pl-[260px]' };
};
