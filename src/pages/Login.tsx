import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Sun, Moon, Loader2, Mail, Lock } from 'lucide-react';
import { toast } from 'sonner';
import { useTheme } from '@/context/ThemeContext';
import { scaleIn, fadeIn } from '@/lib/motion-variants';
import { cn } from '@/lib/utils';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters')
});

const signupSchema = loginSchema.extend({
  name: z.string().min(2, 'Name is required'),
  confirmPassword: z.string()
}).refine((d) => d.password === d.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword']
});

type LoginForm = z.infer<typeof loginSchema>;
type SignupForm = z.infer<typeof signupSchema>;

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [loading, setLoading] = useState(false);

  const loginForm = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' }
  });

  const signupForm = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' }
  });

  const handleLogin = async (data: LoginForm) => {
  try {
    setLoading(true);

    const response = await fetch("http://127.0.0.1:5000/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(data),
    });

    const result = await response.json();
    console.log("Login Response:", result);

    setLoading(false);

    if (response.ok) {
      toast.success(`Welcome back, ${result.name}!`);

      if (result.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } else {
      toast.error(result.message);
    }
  } catch (error) {
    setLoading(false);
    toast.error("Unable to connect to the server.");
    console.error(error);
  }
  
};

  const handleSignup = async (_data: SignupForm) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    toast.success('Account created successfully!');
    setMode('login');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-background to-primary-100/50 dark:from-background-dark dark:via-surface-dark dark:to-primary-900/20" />
      <div className="absolute inset-0 opacity-30 dark:opacity-10" style={{
        backgroundImage: 'radial-gradient(circle at 25% 25%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 75% 75%, #60a5fa 0%, transparent 50%)'
      }} />

      {/* Dark Mode Toggle */}
      <button
        onClick={toggleTheme}
        aria-label="Toggle dark mode"
        className="absolute top-6 right-6 p-2.5 rounded-xl bg-surface/80 dark:bg-surface-dark/80 backdrop-blur border border-border dark:border-border-dark shadow-soft hover:shadow-soft-hover transition-all z-10"
      >
        {isDark ? <Sun className="w-5 h-5 text-warning-500" /> : <Moon className="w-5 h-5 text-primary-600" />}
      </button>

      <motion.div
        variants={scaleIn}
        initial="initial"
        animate="animate"
        className="relative w-full max-w-md bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-2xl shadow-soft-hover p-8 z-10"
      >
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-primary-500 flex items-center justify-center shadow-lg shadow-primary-500/30 mb-4">
            <Activity className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-extrabold text-text-primary dark:text-text-primary-dark">Aetheria EHR</h1>
          <p className="text-sm text-text-secondary dark:text-text-secondary-dark mt-1">
            {mode === 'login' ? 'Sign in to your account' : 'Create your account'}
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="flex rounded-xl bg-background dark:bg-background-dark p-1 mb-6">
          {(['login', 'signup'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={cn(
                'flex-1 py-2 text-sm font-semibold rounded-lg transition-all',
                mode === m
                  ? 'bg-surface dark:bg-surface-dark text-primary-600 dark:text-primary-400 shadow-sm'
                  : 'text-text-secondary dark:text-text-secondary-dark hover:text-text-primary'
              )}
            >
              {m === 'login' ? 'Sign In' : 'Sign Up'}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {mode === 'login' ? (
            <motion.form
              key="login"
              variants={fadeIn}
              initial="initial"
              animate="animate"
              exit="exit"
              onSubmit={loginForm.handleSubmit(handleLogin)}
              className="space-y-4"
            >
              <div>
                <label className="text-xs font-medium text-text-secondary dark:text-text-secondary-dark mb-1.5 block">Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
                  <input
                    {...loginForm.register('email')}
                    type="email"
                    placeholder="you@hospital.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                {loginForm.formState.errors.email && (
                  <motion.p variants={fadeIn} initial="initial" animate="animate" className="text-xs text-danger-500 mt-1">{loginForm.formState.errors.email.message}</motion.p>
                )}
              </div>

              <div>
                <label className="text-xs font-medium text-text-secondary dark:text-text-secondary-dark mb-1.5 block">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
                  <input
                    {...loginForm.register('password')}
                    type="password"
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                {loginForm.formState.errors.password && (
                  <motion.p variants={fadeIn} initial="initial" animate="animate" className="text-xs text-danger-500 mt-1">{loginForm.formState.errors.password.message}</motion.p>
                )}
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 text-text-secondary dark:text-text-secondary-dark cursor-pointer">
                  <input type="checkbox" className="rounded border-border text-primary-500 focus:ring-primary-500" />
                  Remember me
                </label>
                <button type="button" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">Forgot password?</button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-xl bg-primary-500 text-white font-semibold text-sm hover:bg-primary-600 shadow-lg shadow-primary-500/25 transition-all active:scale-[0.98] disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                Sign In
              </button>
            </motion.form>
          ) : (
            <motion.form
              key="signup"
              variants={fadeIn}
              initial="initial"
              animate="animate"
              exit="exit"
              onSubmit={signupForm.handleSubmit(handleSignup)}
              className="space-y-4"
            >
              {(['name', 'email', 'password', 'confirmPassword'] as const).map((field) => (
                <div key={field}>
                  <label className="text-xs font-medium text-text-secondary dark:text-text-secondary-dark mb-1.5 block capitalize">
                    {field === 'confirmPassword' ? 'Confirm Password' : field}
                  </label>
                  <input
                    {...signupForm.register(field)}
                    type={field.includes('password') ? 'password' : field === 'email' ? 'email' : 'text'}
                    placeholder={field === 'name' ? 'Dr. Jane Smith' : field === 'email' ? 'you@hospital.com' : '••••••••'}
                    className="w-full px-4 py-2.5 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  {signupForm.formState.errors[field] && (
                    <motion.p variants={fadeIn} initial="initial" animate="animate" className="text-xs text-danger-500 mt-1">
                      {signupForm.formState.errors[field]?.message}
                    </motion.p>
                  )}
                </div>
              ))}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-xl bg-primary-500 text-white font-semibold text-sm hover:bg-primary-600 shadow-lg shadow-primary-500/25 transition-all active:scale-[0.98] disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                Create Account
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
