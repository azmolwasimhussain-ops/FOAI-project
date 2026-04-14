import { X, Clock, Tag, User, MessageSquare, CheckCircle2, Bot } from 'lucide-react';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

const STATUS_STYLES = {
  open: 'bg-rose-50 text-rose-600 border-rose-200',
  in_progress: 'bg-amber-50 text-amber-600 border-amber-200',
  resolved: 'bg-emerald-50 text-emerald-600 border-emerald-200',
};
const STATUS_LABELS = { open: 'Open', in_progress: 'In Progress', resolved: 'Resolved' };

const DUMMY_THREAD = [
  { sender: 'customer', text: 'Hi, I cannot access my account after the password reset. It says my credentials are invalid.', time: '09:12 AM', name: 'Customer' },
  { sender: 'ai', text: 'Hello! I understand you\'re having trouble logging in after a password reset. Let me check your account status right now.', time: '09:12 AM', name: 'AI Agent' },
  { sender: 'ai', text: 'I can see your account is in good standing. Could you confirm which email address you used for the reset?', time: '09:13 AM', name: 'AI Agent' },
  { sender: 'customer', text: 'I used alice@email.com, same as always.', time: '09:15 AM', name: 'Customer' },
];

export default function TicketDetail({ ticket, onClose }) {
  if (!ticket) return null;

  const thread = DUMMY_THREAD;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 30 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col h-full overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-start justify-between p-5 border-b border-slate-100">
          <div className="flex-1 min-w-0 pr-3">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="font-mono text-xs text-slate-400 font-medium">{ticket.id}</span>
              <span className={clsx('text-xs font-semibold px-2 py-0.5 rounded-full border', STATUS_STYLES[ticket.status])}>
                {STATUS_LABELS[ticket.status]}
              </span>
            </div>
            <h3 className="font-semibold text-slate-800 leading-snug text-sm">{ticket.subject}</h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors shrink-0">
            <X size={18} />
          </button>
        </div>

        {/* Metadata */}
        <div className="grid grid-cols-2 gap-3 p-5 border-b border-slate-100">
          {[
            { icon: User, label: 'Customer', value: ticket.customer },
            { icon: Tag, label: 'Category', value: ticket.category },
            { icon: Bot, label: 'Agent', value: ticket.agent },
            { icon: Clock, label: 'Opened', value: new Date(ticket.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-2">
              <Icon size={13} className="text-slate-400 shrink-0" />
              <div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">{label}</div>
                <div className="text-xs text-slate-700 font-medium mt-0.5">{value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Conversation Thread */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
          {thread.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.07 }}
              className={clsx('flex', msg.sender === 'customer' ? 'justify-start' : 'justify-end')}
            >
              <div className={clsx(
                'max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm',
                msg.sender === 'customer'
                  ? 'bg-white border border-slate-100 text-slate-800 rounded-tl-sm'
                  : 'bg-brand-600 text-white rounded-tr-sm'
              )}>
                <p className="text-[10px] font-semibold mb-1 opacity-70">{msg.name}</p>
                <p className="leading-relaxed">{msg.text}</p>
                <p className={clsx('text-[10px] mt-2', msg.sender === 'customer' ? 'text-slate-400' : 'text-brand-200')}>{msg.time}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Reply Input */}
        <div className="p-4 border-t border-slate-100 bg-white">
          <textarea
            rows={2}
            className="w-full text-sm border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 resize-none placeholder:text-slate-400 transition-all"
            placeholder="Type a reply or let AI handle it..."
          />
          <div className="flex justify-between items-center mt-3">
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-lg hover:bg-emerald-100 transition-colors">
              <CheckCircle2 size={12} /> Mark Resolved
            </button>
            <div className="flex gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-brand-600 bg-brand-50 border border-brand-100 rounded-lg hover:bg-brand-100 transition-colors">
                <Bot size={12} /> AI Reply
              </button>
              <button className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium text-white bg-brand-600 rounded-lg hover:bg-brand-700 transition-colors shadow-sm">
                <MessageSquare size={12} /> Send
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
