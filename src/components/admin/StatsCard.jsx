import { motion } from 'framer-motion';
import { clsx } from 'clsx';

export default function StatsCard({ icon: Icon, label, value, sub, color = 'blue', delay = 0 }) {
  const colorMap = {
    blue: 'bg-brand-50 text-brand-600 border-brand-100',
    green: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    amber: 'bg-amber-50 text-amber-600 border-amber-100',
    purple: 'bg-violet-50 text-violet-600 border-violet-100',
    rose: 'bg-rose-50 text-rose-600 border-rose-100',
    slate: 'bg-slate-100 text-slate-600 border-slate-200',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-slate-500">{label}</span>
        <div className={clsx('w-9 h-9 rounded-xl border flex items-center justify-center', colorMap[color])}>
          <Icon size={18} />
        </div>
      </div>
      <div className="text-3xl font-bold text-slate-900 tracking-tight">{value}</div>
      {sub && <div className="mt-1.5 text-xs text-slate-400 font-medium">{sub}</div>}
    </motion.div>
  );
}
