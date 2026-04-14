import { useState } from 'react';
import { Ticket, CheckCircle2, Clock, Star } from 'lucide-react';
import { clsx } from 'clsx';
import StatsCard from './StatsCard';
import TicketTable from './TicketTable';
import AgentPanel from './AgentPanel';
import ActivityFeed from './ActivityFeed';
import { tickets, stats, agentActivity, recentActivity } from '../../data/dummyData';

const STATUS_FILTERS = ['All', 'Open', 'In Progress', 'Resolved'];

export default function DashboardTab() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredTickets = tickets.filter((t) => {
    return activeFilter === 'All' ||
      (activeFilter === 'Open' && t.status === 'open') ||
      (activeFilter === 'In Progress' && t.status === 'in_progress') ||
      (activeFilter === 'Resolved' && t.status === 'resolved');
  });

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-slate-50 dark:bg-slate-900 transition-colors duration-300 min-h-0">
      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard icon={Ticket} label="Open Tickets" value={stats.openTickets} sub="Needs attention" color="rose" delay={0} />
        <StatsCard icon={CheckCircle2} label="Resolved Today" value={stats.resolvedToday} sub="+1 from yesterday" color="green" delay={0.05} />
        <StatsCard icon={Clock} label="Avg Response" value={stats.avgResponseTime} sub="Last 24 hours" color="blue" delay={0.1} />
        <StatsCard icon={Star} label="CSAT Score" value={stats.satisfactionScore} sub={`${stats.aiHandledPercent}% AI handled`} color="amber" delay={0.15} />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-4 grid-cols-1">
        {/* Ticket Queue + Table */}
        <div className="space-y-4 overflow-hidden min-w-0">
          {/* Filters */}
          <div className="flex items-center gap-2 flex-wrap">
            {STATUS_FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={clsx(
                  'px-4 py-1.5 rounded-full text-xs font-semibold border transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-sm',
                  activeFilter === f
                    ? 'bg-brand-600 text-white border-brand-600 shadow-brand-500/30'
                    : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-brand-300 dark:hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400'
                )}
              >
                {f}
                {f === 'All' && (
                  <span className="ml-1.5 text-[10px] opacity-60">({tickets.length})</span>
                )}
              </button>
            ))}
          </div>

          <TicketTable
            tickets={filteredTickets}
            onSelectTicket={() => {}} /* Dashboard doesn't select directly in this view, goes to Conversations */
          />
        </div>
      </div>

      {/* Bottom Row: Agents + Activity */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AgentPanel agents={agentActivity} />
        <ActivityFeed activities={recentActivity} />
      </div>
    </div>
  );
}
