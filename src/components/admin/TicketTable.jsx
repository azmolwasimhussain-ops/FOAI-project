import { clsx } from 'clsx';

const STATUS_STYLES = {
  open: 'bg-rose-50 text-rose-600 border-rose-200',
  in_progress: 'bg-amber-50 text-amber-600 border-amber-200',
  resolved: 'bg-emerald-50 text-emerald-600 border-emerald-200',
};
const STATUS_LABELS = { open: 'Open', in_progress: 'In Progress', resolved: 'Resolved' };

const PRIORITY_STYLES = {
  high: 'bg-rose-500',
  medium: 'bg-amber-400',
  low: 'bg-slate-300',
};

export default function TicketTable({ tickets, onSelectTicket, selectedTicketId }) {
  return (
    <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50">
              <th className="text-left py-3 px-4 text-slate-400 font-semibold text-xs uppercase tracking-wider w-6">
                <span className="sr-only">Priority</span>
              </th>
              <th className="text-left py-3 px-4 text-slate-400 font-semibold text-xs uppercase tracking-wider">ID</th>
              <th className="text-left py-3 px-4 text-slate-400 font-semibold text-xs uppercase tracking-wider">Customer</th>
              <th className="text-left py-3 px-4 text-slate-400 font-semibold text-xs uppercase tracking-wider hidden md:table-cell">Subject</th>
              <th className="text-left py-3 px-4 text-slate-400 font-semibold text-xs uppercase tracking-wider hidden lg:table-cell">Category</th>
              <th className="text-left py-3 px-4 text-slate-400 font-semibold text-xs uppercase tracking-wider">Status</th>
              <th className="text-left py-3 px-4 text-slate-400 font-semibold text-xs uppercase tracking-wider hidden lg:table-cell">Agent</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <tr
                key={ticket.id}
                onClick={() => onSelectTicket(ticket)}
                className={clsx(
                  'border-b border-slate-50 cursor-pointer transition-colors hover:bg-brand-50/50',
                  selectedTicketId === ticket.id && 'bg-brand-50 border-l-2 border-l-brand-500'
                )}
              >
                {/* Priority dot */}
                <td className="py-3 px-3">
                  <span className={clsx('inline-block w-2 h-2 rounded-full', PRIORITY_STYLES[ticket.priority])} title={ticket.priority} />
                </td>
                <td className="py-3 px-4 font-mono text-xs text-slate-400 font-medium">{ticket.id}</td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-600 text-[10px] font-bold flex items-center justify-center shrink-0">
                      {ticket.avatar}
                    </div>
                    <div>
                      <div className="font-medium text-slate-800 text-sm leading-tight">{ticket.customer}</div>
                      <div className="text-xs text-slate-400 hidden md:block">{ticket.email}</div>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4 text-slate-600 max-w-[200px] truncate hidden md:table-cell">{ticket.subject}</td>
                <td className="py-3 px-4 hidden lg:table-cell">
                  <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">{ticket.category}</span>
                </td>
                <td className="py-3 px-4">
                  <span className={clsx('text-xs font-semibold px-2.5 py-1 rounded-full border', STATUS_STYLES[ticket.status])}>
                    {STATUS_LABELS[ticket.status]}
                  </span>
                </td>
                <td className="py-3 px-4 text-slate-500 text-xs hidden lg:table-cell">{ticket.agent}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
