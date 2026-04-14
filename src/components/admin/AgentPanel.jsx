import { clsx } from 'clsx';

const STATUS_DOT = {
  active: 'bg-green-400',
  away: 'bg-amber-400',
  offline: 'bg-slate-300',
};

export default function AgentPanel({ agents }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
      <h2 className="text-sm font-semibold text-slate-700 mb-4">Agent Activity</h2>
      <div className="space-y-4">
        {agents.map((agent) => (
          <div key={agent.name} className="flex items-center gap-3">
            <div className="relative shrink-0">
              <div className={clsx(
                'w-9 h-9 rounded-full text-xs font-bold flex items-center justify-center',
                agent.name === 'AI Agent'
                  ? 'bg-brand-100 text-brand-600'
                  : 'bg-slate-100 text-slate-600'
              )}>
                {agent.name === 'AI Agent' ? '🤖' : agent.avatar}
              </div>
              <span className={clsx(
                'absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white',
                STATUS_DOT[agent.status]
              )} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-slate-700 truncate">{agent.name}</span>
                <span className="text-xs text-slate-400 ml-2 shrink-0">{agent.active} active</span>
              </div>
              {/* Progress bar */}
              <div className="mt-1.5 flex items-center gap-2">
                <div className="flex-1 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-brand-500 transition-all duration-700"
                    style={{ width: `${Math.min((agent.resolved / 50) * 100, 100)}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-400 shrink-0">{agent.resolved} resolved</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
