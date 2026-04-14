import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import ChatbotWidget from '../components/ChatbotWidget';

export default function CustomerWebsite() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans selection:bg-brand-200 selection:text-brand-900 overflow-x-hidden transition-colors duration-300">
      {/* Navigation */}
      <nav className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md sticky top-0 z-30 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center shadow-md">
              <Zap size={20} className="text-white" />
            </div>
            <span className="text-xl font-bold text-slate-800 dark:text-white tracking-tight">NexusFlow</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a href="#" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Home</a>
            <a href="#" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">About</a>
            <a href="#" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Contact</a>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="hidden sm:block text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
              Log in
            </Link>
            <Link to="/signup" className="px-5 py-2.5 text-sm font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg hover:bg-slate-800 dark:hover:bg-slate-100 hover:shadow-lg transition-all hover:-translate-y-0.5">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-24 pb-32 overflow-hidden">
          {/* Background decorations */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-400/20 dark:bg-brand-500/10 blur-[120px] rounded-full pointer-events-none transition-colors" />
          
          <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50 dark:bg-brand-500/10 border border-brand-100 dark:border-brand-500/20 text-brand-700 dark:text-brand-400 text-xs font-semibold uppercase tracking-wider mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
              </span>
              Intelligent Support Active
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-8"
            >
              Support that scales <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-blue-400 dark:from-brand-400 dark:to-blue-300">with your business</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed"
            >
              Experience the next generation of customer service. Our AI-driven platform resolves queries instantly, 24/7.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link to="/signup" className="px-8 py-4 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 transition-all hover:shadow-lg hover:shadow-brand-500/30 hover:-translate-y-0.5 flex items-center gap-2 w-full sm:w-auto justify-center">
                Try for Free <ArrowRight size={18} />
              </Link>
              <Link to="/login" className="px-8 py-4 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-xl font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all hover:-translate-y-0.5 hover:shadow-md w-full sm:w-auto justify-center">
                Sign in to Workspace
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Features minimal */}
        <section className="py-24 bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800 transition-colors duration-300">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-12">
              {[
                { icon: Zap, title: "Lightning Fast", desc: "Instant responses powered by advanced AI models." },
                { icon: Shield, title: "Secure & Compliant", desc: "Enterprise-grade security protecting your data." },
                { icon: CheckCircle2, title: "Always Accurate", desc: "Trained on your knowledge base for exact answers." }
              ].map((feat, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                  key={i} 
                  className="group p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-brand-200 dark:hover:border-brand-500/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-100 dark:bg-brand-500/20 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <feat.icon size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-3 transition-colors">{feat.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed transition-colors">{feat.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <ChatbotWidget />
    </div>
  );
}
