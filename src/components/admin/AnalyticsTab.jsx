import { motion } from 'framer-motion';
import { MessageSquare, Clock, AlertTriangle, Smile } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import StatsCard from './StatsCard';

const CATEGORY_DATA = [
  { name: 'Billing', value: 45 },
  { name: 'Technical', value: 85 },
  { name: 'Account', value: 35 },
  { name: 'General', value: 20 },
];

const SENTIMENT_DATA = [
  { name: 'Positive', value: 60, color: '#10b981' },
  { name: 'Neutral', value: 25, color: '#94a3b8' },
  { name: 'Negative', value: 15, color: '#f43f5e' },
];

export default function AnalyticsTab() {
  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50 dark:bg-slate-900 transition-colors duration-300 min-h-0">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white transition-colors">Support Metrics Overview</h2>
        <select className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-600 dark:text-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 shadow-sm cursor-pointer transition-all hover:border-brand-300">
          <option>Last 7 Days</option>
          <option>Last 30 Days</option>
          <option>This Quarter</option>
        </select>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard icon={MessageSquare} label="Total Conversations" value="1,284" sub="+12% from last week" color="blue" delay={0} />
        <StatsCard icon={Clock} label="Avg Response Time" value="1m 24s" sub="-18s from last week" color="emerald" delay={0.1} />
        <StatsCard icon={AlertTriangle} label="Escalation Rate" value="8.4%" sub="+1.2% from last week" color="rose" delay={0.2} />
        <StatsCard icon={Smile} label="Positive Sentiment" value="75%" sub="Top performing metrics" color="purple" delay={0.3} />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-6 mt-2">
        {/* Issue Categories Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
        >
          <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-6 transition-colors">Issue Volume by Category</h3>
          <div className="h-72 w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CATEGORY_DATA} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b', fontWeight: 500 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b', fontWeight: 500 }} />
                <RechartsTooltip 
                  cursor={{ fill: '#f8fafc' }} 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} 
                />
                <Bar dataKey="value" fill="#0ea5e9" radius={[6, 6, 0, 0]} barSize={48} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Sentiment Distribution Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
        >
          <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-2 transition-colors">Sentiment Distribution</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 transition-colors">Breakdown of AI-analyzed customer sentiment across all tickets.</p>
          
          <div className="h-64 w-full flex items-center justify-center relative mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={SENTIMENT_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={85}
                  outerRadius={115}
                  paddingAngle={4}
                  dataKey="value"
                  stroke="none"
                >
                  {SENTIMENT_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} 
                  itemStyle={{ fontSize: '13px', fontWeight: 600, color: '#334155' }}
                />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Center Label for Donut */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-2">
              <span className="text-3xl font-extrabold text-slate-800 dark:text-white transition-colors">85%</span>
              <span className="text-[10px] uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold mt-1 transition-colors">Satisfaction</span>
            </div>
          </div>
          
          {/* Custom Legend */}
          <div className="flex justify-center gap-6 mt-4">
            {SENTIMENT_DATA.map(item => (
              <div key={item.name} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: item.color }} />
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 transition-colors">{item.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
