import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Loader2, Camera, Shield, Bell, Palette, Users, CreditCard } from 'lucide-react';
import { toast } from 'sonner';
import { PageHeader } from '@/components/shared/PageHeader';
import { useTheme } from '@/context/ThemeContext';
import { CURRENT_USER } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { fadeIn } from '@/lib/motion-variants';

const SECTIONS = [
  { id: 'profile', label: 'Profile', icon: Camera },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'team', label: 'Team / Roles', icon: Users },
  { id: 'billing', label: 'Billing', icon: CreditCard }
] as const;

type Section = typeof SECTIONS[number]['id'];

const NOTIF_SETTINGS = [
  { id: 'critical', label: 'Critical Lab Alerts', desc: 'Immediate alerts for critical values', default: true },
  { id: 'appointments', label: 'Appointment Reminders', desc: 'Upcoming appointment notifications', default: true },
  { id: 'ai', label: 'AI Risk Updates', desc: 'When AI re-classifies patient risk', default: true },
  { id: 'system', label: 'System Updates', desc: 'Platform maintenance and updates', default: false },
  { id: 'email', label: 'Email Digest', desc: 'Daily summary via email', default: false }
];

export const SettingsPage: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<Section>('profile');
  const [saving, setSaving] = useState(false);
  const [notifs, setNotifs] = useState<Record<string, boolean>>(
    Object.fromEntries(NOTIF_SETTINGS.map((n) => [n.id, n.default]))
  );
  const [twoFA, setTwoFA] = useState(false);
  const [profile, setProfile] = useState({
    name: CURRENT_USER.name,
    email: CURRENT_USER.email,
    role: CURRENT_USER.role,
    phone: '+1 (555) 123-4567'
  });

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSaving(false);
    toast.success('Settings saved successfully');
  };

  const toggleNotif = (id: string) => {
    setNotifs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div>
      <PageHeader
        title="Settings"
        description="Manage your account preferences and system configuration"
        breadcrumbs={[{ label: 'Home' }, { label: 'Settings' }]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sub-nav */}
        <div className="bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-2xl p-3 shadow-soft space-y-1 h-fit">
          {SECTIONS.map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={cn(
                  'flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-medium transition-colors',
                  activeSection === section.id
                    ? 'bg-primary-500/10 text-primary-600 dark:text-primary-400'
                    : 'text-text-secondary hover:bg-background dark:hover:bg-background-dark hover:text-text-primary'
                )}
              >
                <Icon className="w-4 h-4" />
                {section.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="lg:col-span-3 bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-2xl p-6 shadow-soft">
          <AnimatePresence mode="wait">
            <motion.div key={activeSection} variants={fadeIn} initial="initial" animate="animate" exit="exit">
              {activeSection === 'profile' && (
                <div className="space-y-6">
                  <h3 className="text-lg font-bold">Profile Settings</h3>
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <img src={CURRENT_USER.avatar} alt="" className="w-20 h-20 rounded-2xl object-cover ring-4 ring-primary-500/10" />
                      <button aria-label="Upload avatar" className="absolute -bottom-1 -right-1 p-1.5 rounded-lg bg-primary-500 text-white shadow-lg">
                        <Camera className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{profile.name}</p>
                      <p className="text-xs text-text-secondary">{profile.role}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {([
                      { key: 'name' as const, label: 'Full Name' },
                      { key: 'email' as const, label: 'Email' },
                      { key: 'role' as const, label: 'Role' },
                      { key: 'phone' as const, label: 'Phone' }
                    ]).map((field) => (
                      <div key={field.key}>
                        <label className="text-xs font-medium text-text-secondary mb-1 block">{field.label}</label>
                        <input
                          value={profile[field.key]}
                          onChange={(e) => setProfile({ ...profile, [field.key]: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === 'security' && (
                <div className="space-y-6">
                  <h3 className="text-lg font-bold">Security</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-medium text-text-secondary mb-1 block">Current Password</label>
                      <input type="password" placeholder="••••••••" className="w-full max-w-md px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-text-secondary mb-1 block">New Password</label>
                      <input type="password" placeholder="••••••••" className="w-full max-w-md px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-xl bg-background dark:bg-background-dark border border-border dark:border-border-dark">
                    <div>
                      <p className="text-sm font-semibold">Two-Factor Authentication</p>
                      <p className="text-xs text-text-secondary mt-0.5">Add an extra layer of security</p>
                    </div>
                    <button
                      onClick={() => setTwoFA(!twoFA)}
                      aria-label="Toggle 2FA"
                      className={cn(
                        'relative w-11 h-6 rounded-full transition-colors',
                        twoFA ? 'bg-primary-500' : 'bg-border dark:bg-border-dark'
                      )}
                    >
                      <span className={cn('absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform', twoFA ? 'translate-x-5' : 'translate-x-0.5')} />
                    </button>
                  </div>
                </div>
              )}

              {activeSection === 'notifications' && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold">Notification Preferences</h3>
                  {NOTIF_SETTINGS.map((n) => (
                    <div key={n.id} className="flex items-center justify-between p-4 rounded-xl bg-background dark:bg-background-dark border border-border dark:border-border-dark">
                      <div>
                        <p className="text-sm font-semibold">{n.label}</p>
                        <p className="text-xs text-text-secondary mt-0.5">{n.desc}</p>
                      </div>
                      <button
                        onClick={() => toggleNotif(n.id)}
                        aria-label={`Toggle ${n.label}`}
                        className={cn(
                          'relative w-11 h-6 rounded-full transition-colors',
                          notifs[n.id] ? 'bg-primary-500' : 'bg-border dark:bg-border-dark'
                        )}
                      >
                        <motion.span
                          animate={{ x: notifs[n.id] ? 20 : 2 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                          className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow"
                        />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {activeSection === 'appearance' && (
                <div className="space-y-6">
                  <h3 className="text-lg font-bold">Appearance</h3>
                  <div className="flex items-center justify-between p-4 rounded-xl bg-background dark:bg-background-dark border border-border dark:border-border-dark">
                    <div className="flex items-center gap-3">
                      <motion.div
                        key={isDark ? 'moon' : 'sun'}
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        {isDark ? <Moon className="w-5 h-5 text-primary-400" /> : <Sun className="w-5 h-5 text-amber-500" />}
                      </motion.div>
                      <div>
                        <p className="text-sm font-semibold">Dark Mode</p>
                        <p className="text-xs text-text-secondary">{isDark ? 'Dark theme active' : 'Light theme active'}</p>
                      </div>
                    </div>
                    <button
                      onClick={toggleTheme}
                      aria-label="Toggle dark mode"
                      className={cn(
                        'relative w-11 h-6 rounded-full transition-colors',
                        isDark ? 'bg-primary-500' : 'bg-border'
                      )}
                    >
                      <motion.span
                        animate={{ x: isDark ? 20 : 2 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow"
                      />
                    </button>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-3">Accent Color Preview</p>
                    <div className="flex gap-3">
                      {['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444'].map((color) => (
                        <button
                          key={color}
                          aria-label={`Accent color ${color}`}
                          className="w-10 h-10 rounded-xl border-2 border-transparent hover:border-text-primary transition-colors"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'team' && (
                <div className="text-center py-12">
                  <Users className="w-12 h-12 text-text-secondary/30 mx-auto mb-3" />
                  <p className="text-sm font-semibold text-text-secondary">Team management coming soon</p>
                  <p className="text-xs text-text-secondary/70 mt-1">Invite team members and manage roles</p>
                </div>
              )}

              {activeSection === 'billing' && (
                <div className="text-center py-12">
                  <CreditCard className="w-12 h-12 text-text-secondary/30 mx-auto mb-3" />
                  <p className="text-sm font-semibold text-text-secondary">Professional Plan — $49/mo</p>
                  <p className="text-xs text-text-secondary/70 mt-1">Next billing date: August 15, 2026</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {['profile', 'security', 'notifications'].includes(activeSection) && (
            <div className="mt-6 pt-6 border-t border-border dark:border-border-dark flex justify-end">
              <button
                onClick={handleSave}
                disabled={saving}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-500 text-white font-semibold text-sm hover:bg-primary-600 transition-colors disabled:opacity-70"
              >
                {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                Save Changes
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
