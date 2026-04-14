import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Mail, Lock, User, ArrowRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

export default function AuthPage({ defaultMode = 'login' }) {
  const [isLogin, setIsLogin] = useState(defaultMode === 'login');
  const navigate = useNavigate();

  useEffect(() => {
    setIsLogin(defaultMode === 'login');
  }, [defaultMode]);

  const toggleMode = () => {
    setIsLogin(!isLogin);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate login and redirect to the dashboard
    navigate('/admin');
  };

  return (
    <div className="min-h-screen flex w-full bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Left Side - Graphic Panel (Hidden on Mobile) */}
      <div className="hidden lg:flex w-[45%] bg-slate-900 border-r border-slate-800 relative flex-col justify-between p-12 overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-600/30 blur-[130px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none translate-y-1/3 -translate-x-1/3" />

        <div className="relative z-10 flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center shadow-lg shadow-brand-500/20">
              <Zap size={22} className="text-white" />
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">NexusFlow</span>
          </Link>
        </div>

        <div className="relative z-10 space-y-6">
          <div className="space-y-4">
            <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
              Start delivering <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-blue-300">superhuman</span> support today.
            </h1>
            <p className="text-lg text-slate-400 max-w-md leading-relaxed">
              Join thousands of businesses bridging the gap between customer queries and instant resolution with our intelligent agentic system.
            </p>
          </div>

          <div className="flex items-center gap-4 pt-8 border-t border-slate-800">
            <div className="flex -space-x-4">
              <img src={`https://i.pravatar.cc/100?img=12`} alt="User" className="w-12 h-12 rounded-full border-2 border-slate-900" />
              <img src={`https://i.pravatar.cc/100?img=43`} alt="User" className="w-12 h-12 rounded-full border-2 border-slate-900" />
              <img src={`https://i.pravatar.cc/100?img=64`} alt="User" className="w-12 h-12 rounded-full border-2 border-slate-900" />
            </div>
            <div className="text-sm font-medium text-slate-400">
              <span className="text-white font-bold block">4.9/5 Rating</span>
              from 2,000+ support leaders
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form Panel */}
      <div className="w-full lg:w-[55%] flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-2 mb-10 justify-center">
            <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center shadow-lg">
                <Zap size={18} className="text-white" />
              </div>
              <span className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">NexusFlow</span>
            </Link>
          </div>

          <div className="space-y-2 text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              {isLogin ? 'Welcome back' : 'Create an account'}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              {isLogin ? 'Enter your details to access your dashboard' : 'Set up your agentic support system in minutes'}
            </p>
          </div>

          {/* Third-party Sign In */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <button className="flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Google
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm">
              <svg className="w-5 h-5 text-slate-900 dark:text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              GitHub
            </button>
          </div>

          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-slate-200 dark:border-slate-800" />
            </div>
            <div className="relative flex justify-center text-[11px] uppercase tracking-wider font-bold">
              <span className="bg-slate-50 dark:bg-slate-950 px-4 text-slate-400">Or continue with email</span>
            </div>
          </div>

          {/* Main Auth Form */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            <AnimatePresence mode="popLayout">
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -10 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-1.5 overflow-hidden"
                >
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 block">Full Name</label>
                  <div className="relative flex items-center">
                    <User size={18} className="absolute left-3.5 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="Sarah Chen"
                      className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 dark:text-white outline-none transition-all shadow-sm" 
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 block">Email Address</label>
              <div className="relative flex items-center">
                <Mail size={18} className="absolute left-3.5 text-slate-400" />
                <input 
                  type="email" 
                  placeholder="hello@nexusflow.com"
                  className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 dark:text-white outline-none transition-all shadow-sm" 
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 block">Password</label>
                {isLogin && <a href="#" className="flex text-xs font-semibold text-brand-600 hover:text-brand-500 transition-colors">Forgot password?</a>}
              </div>
              <div className="relative flex items-center">
                <Lock size={18} className="absolute left-3.5 text-slate-400" />
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 dark:text-white outline-none transition-all shadow-sm" 
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full group mt-6 bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-brand-500/30 transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
            >
              {isLogin ? 'Sign In to Dashboard' : 'Create Account'}
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          {/* Toggle Login/Signup State */}
          <p className="mt-8 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
            {isLogin ? "Don't have an account?" : "Already properly configured?"} {' '}
            <button 
              onClick={toggleMode}
              className="text-brand-600 dark:text-brand-400 hover:underline hover:text-brand-500 transition-colors focus:outline-none"
            >
              {isLogin ? 'Sign up for free' : 'Sign in to workspace'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
