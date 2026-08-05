import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Bell,
  Menu,
  Sun,
  Moon,
  User,
  Settings,
  LogOut,
  AlertTriangle,
  Calendar,
  FlaskConical
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme } from '@/context/ThemeContext';
import { MOCK_NOTIFICATIONS, CURRENT_USER } from '@/lib/mock-data';
import { staggerContainer, slideUp } from '@/lib/motion-variants';

interface TopNavProps {
  onMenuClick: () => void;
}

const PAGE_TITLES: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/patients': 'Patient Management',
  '/records': 'Medical Records',
  '/ai-prediction': 'AI Prediction',
  '/analytics': 'Analytics',
  '/settings': 'Settings'
};

const NOTIF_ICONS = {
  alert: AlertTriangle,
  appointment: Calendar,
  system: Bell,
  lab: FlaskConical
};

export const TopNav: React.FC<TopNavProps> = ({ onMenuClick }) => {
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const [bellShake, setBellShake] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const pageTitle =
    location.pathname.startsWith('/patients/') && location.pathname !== '/patients'
      ? 'Patient Profile'
      : PAGE_TITLES[location.pathname] || 'Aetheria EHR';

  const simulateNewNotification = () => {
    setBellShake(true);
    setTimeout(() => setBellShake(false), 600);
    const newNotif = {
      id: `N-${Date.now()}`,
      title: 'New Lab Result',
      message: 'Blood panel results ready for review.',
      time: 'Just now',
      read: false,
      type: 'lab' as const
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-30 transition-all duration-300 border-b',
        scrolled
          ? 'bg-surface/80 dark:bg-surface-dark/80 backdrop-blur-lg border-border dark:border-border-dark shadow-soft'
          : 'bg-surface dark:bg-surface-dark border-transparent'
      )}
    >
      <div className="flex items-center justify-between px-4 lg:px-8 h-16">
        {/* Left */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            aria-label="Open menu"
            className="lg:hidden p-2 rounded-xl hover:bg-background dark:hover:bg-background-dark transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-bold text-text-primary dark:text-text-primary-dark">{pageTitle}</h1>
        </div>

        {/* Right */}
        <div className="flex items-center gap-2">
          {/* Global Search */}
          <button
            aria-label="Global search"
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-border dark:border-border-dark bg-background dark:bg-background-dark text-xs text-text-secondary dark:text-text-secondary-dark hover:border-primary-500/50 transition-colors"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search...</span>
            <kbd className="ml-4 px-1.5 py-0.5 rounded bg-surface dark:bg-surface-dark border border-border dark:border-border-dark text-[10px] font-mono">⌘K</kbd>
          </button>

          {/* Demo notification trigger */}
          <button
            onClick={simulateNewNotification}
            className="hidden md:block text-[10px] px-2 py-1 rounded-lg bg-primary-500/10 text-primary-600 dark:text-primary-400 font-medium hover:bg-primary-500/20 transition-colors"
          >
            Demo Alert
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => { setNotifOpen(!notifOpen); setUserOpen(false); }}
              aria-label="Notifications"
              className="relative p-2 rounded-xl hover:bg-background dark:hover:bg-background-dark transition-colors"
            >
              <motion.div animate={bellShake ? { rotate: [0, -15, 15, -10, 10, 0], scale: [1, 1.1, 1] } : {}} transition={{ duration: 0.5 }}>
                <Bell className="w-5 h-5 text-text-secondary dark:text-text-secondary-dark" />
              </motion.div>
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-danger-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            <AnimatePresence>
              {notifOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    className="absolute right-0 top-full mt-2 w-80 bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-2xl shadow-soft-hover z-50 overflow-hidden"
                  >
                    <div className="px-4 py-3 border-b border-border dark:border-border-dark">
                      <h3 className="text-sm font-bold text-text-primary dark:text-text-primary-dark">Notifications</h3>
                    </div>
                    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="max-h-80 overflow-y-auto">
                      {notifications.map((n) => {
                        const Icon = NOTIF_ICONS[n.type] || Bell;
                        return (
                          <motion.div
                            key={n.id}
                            variants={slideUp}
                            className={cn(
                              'flex gap-3 px-4 py-3 hover:bg-background dark:hover:bg-background-dark transition-colors cursor-pointer border-b border-border/50 dark:border-border-dark/50 last:border-0',
                              !n.read && 'bg-primary-50/30 dark:bg-primary-950/20'
                            )}
                            onClick={() => setNotifications((prev) => prev.map((x) => x.id === n.id ? { ...x, read: true } : x))}
                          >
                            <div className="relative flex-shrink-0">
                              <div className="p-2 rounded-lg bg-primary-500/10">
                                <Icon className="w-4 h-4 text-primary-500" />
                              </div>
                              {!n.read && <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-primary-500" />}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold text-text-primary dark:text-text-primary-dark">{n.title}</p>
                              <p className="text-[11px] text-text-secondary dark:text-text-secondary-dark mt-0.5 line-clamp-2">{n.message}</p>
                              <p className="text-[10px] text-text-secondary/70 mt-1">{n.time}</p>
                            </div>
                          </motion.div>
                        );
                      })}
                    </motion.div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => { setUserOpen(!userOpen); setNotifOpen(false); }}
              aria-label="User menu"
              className="flex items-center gap-2 p-1 rounded-xl hover:bg-background dark:hover:bg-background-dark transition-colors"
            >
              <img src={CURRENT_USER.avatar} alt="" className="w-8 h-8 rounded-full object-cover ring-2 ring-primary-500/20" />
            </button>

            <AnimatePresence>
              {userOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setUserOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    className="absolute right-0 top-full mt-2 w-56 bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-2xl shadow-soft-hover z-50 overflow-hidden py-1"
                  >
                    <div className="px-4 py-3 border-b border-border dark:border-border-dark">
                      <p className="text-sm font-semibold text-text-primary dark:text-text-primary-dark">{CURRENT_USER.name}</p>
                      <p className="text-xs text-text-secondary dark:text-text-secondary-dark">{CURRENT_USER.email}</p>
                    </div>
                    {[
                      { icon: User, label: 'Profile', action: () => navigate('/settings') },
                      { icon: Settings, label: 'Settings', action: () => navigate('/settings') },
                      { icon: isDark ? Sun : Moon, label: isDark ? 'Light Mode' : 'Dark Mode', action: toggleTheme },
                      { icon: LogOut, label: 'Logout', action: () => navigate('/login') }
                    ].map((item) => (
                      <button
                        key={item.label}
                        onClick={() => { item.action(); setUserOpen(false); }}
                        className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-text-primary dark:text-text-primary-dark hover:bg-background dark:hover:bg-background-dark transition-colors"
                      >
                        <item.icon className="w-4 h-4 text-text-secondary" />
                        {item.label}
                      </button>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
};
