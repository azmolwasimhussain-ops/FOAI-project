import { clsx } from 'clsx';
import { CheckCircle2, Plus, RefreshCcw } from 'lucide-react';

const TYPE_STYLES = {
  resolve: 'bg-emerald-100 text-emerald-600',
  new: 'bg-rose-100 text-rose-500',
  assign: 'bg-brand-100 text-brand-600',
};

const TYPE_ICONS = {
  resolve: CheckCircle2,
  new: Plus,
  assign: RefreshCcw,
};

export default function ActivityFeed({ activities }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
      <h2 className="text-sm font-semibold text-slate-700 mb-4">Recent Activity</h2>
      <div className="space-y-3">
        {activities.map((item) => {
          const Icon = TYPE_ICONS[item.type];
          return (
            <div key={item.id} className="flex items-start gap-3">
              <div className={clsx('w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5', TYPE_STYLES[item.type])}>
                <Icon size={13} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-slate-600 leading-relaxed">{item.text}</p>
                <p className="text-[10px] text-slate-400 mt-0.5 font-medium">{item.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
