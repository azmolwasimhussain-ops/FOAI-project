import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, MessageSquare, BarChart3, Settings,
  Search, Bell, ChevronDown, Zap, MoreVertical,
  Paperclip, Send, CheckCircle2, User, Sparkles, Info, Smile, AlertCircle, Tag
} from 'lucide-react';
import { clsx } from 'clsx';
import { tickets } from '../data/dummyData';
import AnalyticsTab from '../components/admin/AnalyticsTab';
import DashboardTab from '../components/admin/DashboardTab';
import { Skeleton } from '../components/ui/Skeleton';

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: MessageSquare, label: 'Conversations', badge: 3 },
  { icon: BarChart3, label: 'Analytics' },
  { icon: Settings, label: 'Settings' },
];

// Transform tickets into chat-like objects
const chats = tickets.map((t, idx) => {
  const sentiments = ['negative', 'neutral', 'positive'];
  const sentiment = sentiments[idx % 3];
  
  return {
    id: t.id,
    user: t.customer,
    avatar: t.avatar,
    lastMessage: t.subject,
    time: new Date(t.lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    unread: t.status === 'open' ? 1 : 0,
    status: t.status,
    insights: {
      summary: `Automated summary: User is experiencing issues regarding their ${t.category.toLowerCase()}. They have provided account details, requesting assistance to resolve: "${t.subject}".`,
      sentiment: sentiment,
      urgency: t.priority,
      category: t.category
    },
    messages: [
      { sender: 'customer', text: t.subject, time: new Date(t.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
      { sender: 'bot', text: 'I understand you are having an issue. Allow me to look into that for you.', time: new Date(t.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    ]
  };
});

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('Analytics');
  const [isLoading, setIsLoading] = useState(true);
  const [chatList, setChatList] = useState(chats);
  const [selectedChatId, setSelectedChatId] = useState(chats[0]?.id);
  const [searchQuery, setSearchQuery] = useState('');
  const [replyText, setReplyText] = useState('');

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, [activeTab]);

  const filteredChats = chatList.filter(c => 
    c.user.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedChat = chatList.find(c => c.id === selectedChatId);

  const handleEscalate = () => {
    if (selectedChatId) {
      setChatList(prev => prev.map(c => c.id === selectedChatId ? { ...c, isEscalated: true } : c));
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-16 md:w-60 bg-slate-900 flex flex-col shrink-0 shadow-xl z-20">
        <div className="h-16 flex items-center justify-center md:justify-start md:px-5 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center shrink-0">
              <Zap size={18} className="text-white" />
            </div>
            <span className="hidden md:block text-white font-bold text-base tracking-tight">SupportOps</span>
          </div>
        </div>

        <nav className="flex-1 py-4 space-y-1 px-2 overflow-y-auto">
          {NAV_ITEMS.map(({ icon: Icon, label, badge }) => (
            <button
              key={label}
              onClick={() => setActiveTab(label)}
              className={clsx(
                'w-full rounded-lg transition-colors flex items-center gap-3 py-2.5 px-2 md:px-3 group',
                activeTab === label ? 'bg-brand-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              )}
            >
              <Icon size={18} className="shrink-0" />
              <span className="hidden md:block text-sm font-medium">{label}</span>
              {badge && (
                <span className="hidden md:flex ml-auto text-[10px] font-bold bg-rose-500 text-white w-5 h-5 rounded-full items-center justify-center">
                  {badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-2 md:p-3 border-t border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5 rounded-lg hover:bg-slate-800 transition-colors p-2 cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-brand-500/20 border border-brand-500/30 flex items-center justify-center text-brand-400 text-xs font-bold shrink-0">
              SC
            </div>
            <div className="hidden md:block flex-1 min-w-0">
              <div className="text-xs font-semibold text-slate-200 truncate">Sarah Chen</div>
              <div className="text-[10px] text-slate-500">Support Agent</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area (Conversations Layout) */}
      <div className="flex-1 flex flex-col min-w-0 bg-white">
        
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 z-10">
          <h1 className="text-lg font-bold text-slate-800">{activeTab}</h1>
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors">
              <Bell size={18} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full" />
            </button>
          </div>
        </header>

        {/* Dynamic UI Content */}
        {activeTab === 'Conversations' && (
          <div className="flex-1 flex overflow-hidden">
          
          {/* Left Panel: Chat List */}
          <div className="w-full md:w-80 lg:w-96 border-r border-slate-200 flex flex-col bg-slate-50 shrink-0 flex-shrink-0">
            <div className="p-4 border-b border-slate-200 bg-white shrink-0">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search messages or users..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-sm bg-slate-100 border-transparent rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:bg-white transition-all"
                />
              </div>
            </div>
            
            
            <div className="flex-1 overflow-y-auto">
              {isLoading ? (
                <div className="p-4 space-y-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex gap-3 items-center">
                      <Skeleton className="w-10 h-10 rounded-full shrink-0" />
                      <div className="space-y-2 flex-1">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-3 w-40" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                filteredChats.map((chat) => (
                  <div
                    key={chat.id}
                    onClick={() => setSelectedChatId(chat.id)}
                    className={clsx(
                      'p-4 border-b border-slate-100 cursor-pointer transition-all hover:bg-slate-100',
                      selectedChatId === chat.id ? 'bg-brand-50/50 relative' : 'bg-white'
                    )}
                  >
                    {selectedChatId === chat.id && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-500" />
                    )}
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-sm shrink-0">
                        {chat.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-baseline mb-1">
                          <span className="font-semibold text-slate-800 text-sm truncate pr-2">{chat.user}</span>
                          <span className="text-[10px] font-medium text-slate-400 shrink-0">{chat.time}</span>
                        </div>
                        <p className="text-xs text-slate-500 truncate">{chat.lastMessage}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right Panel: Selected Conversation */}
          <div className="flex-1 flex flex-col min-w-0 bg-white relative">
            {selectedChat ? (
              <>
                {/* Chat Header */}
                <div className="h-16 px-6 border-b border-slate-200 flex items-center justify-between bg-white shrink-0">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold">
                      {selectedChat.avatar}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="font-bold text-slate-800 text-[15px] leading-tight">{selectedChat.user}</h2>
                        <span className="text-[10px] text-slate-400 font-mono bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">#{selectedChat.id}</span>
                      </div>
                      <div className="flex items-center gap-3 mt-1 flex-wrap">
                        <div className="flex items-center gap-1.5">
                          <span className={clsx("w-1.5 h-1.5 rounded-full animate-pulse", selectedChat.isEscalated ? "bg-rose-500" : "bg-emerald-400")} />
                          <span className={clsx("text-xs font-medium", selectedChat.isEscalated ? "text-rose-600" : "text-slate-500")}>
                            {selectedChat.isEscalated ? "Escalated" : "Online"}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <User size={12} className="text-slate-400" />
                          <span className="text-xs text-slate-500">Agent: Sarah Chen</span>
                        </div>
                        {selectedChat.isEscalated && (
                          <span className="text-[10px] uppercase tracking-wider font-bold bg-rose-100 text-rose-700 px-2 py-0.5 rounded border border-rose-200 flex items-center gap-1">
                            Human Intervention Required
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {!selectedChat.isEscalated && (
                      <button 
                        onClick={handleEscalate}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-600 bg-rose-50 rounded-lg hover:bg-rose-100 transition-colors border border-rose-200"
                      >
                        <User size={14} /> Escalate to Human
                      </button>
                    )}
                    <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-colors">
                      <CheckCircle2 size={14} /> Resolve 
                    </button>
                    <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                      <MoreVertical size={18} />
                    </button>
                  </div>
                </div>

                {/* Messages Feed */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-slate-50/50">
                  {selectedChat.messages.map((msg, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={clsx('flex', msg.sender === 'customer' ? 'justify-start' : 'justify-end')}
                    >
                      <div className={clsx(
                        'max-w-[75%] rounded-2xl px-5 py-3 text-[14px] leading-relaxed shadow-sm flex flex-col',
                        msg.sender === 'customer'
                          ? 'bg-white border border-slate-200 text-slate-800 rounded-tl-sm'
                          : 'bg-brand-600 text-white rounded-tr-sm'
                      )}>
                        <span>{msg.text}</span>
                        <span className={clsx(
                          'text-[10px] mt-1.5 self-end font-medium',
                          msg.sender === 'customer' ? 'text-slate-400' : 'text-brand-200'
                        )}>
                          {msg.time}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Chat Input */}
                <div className="p-4 bg-white border-t border-slate-200 shrink-0">
                  <div className="flex items-end gap-3 max-w-4xl mx-auto">
                    <button className="p-3 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors shrink-0">
                      <Paperclip size={20} />
                    </button>
                    <div className="flex-1 bg-slate-100 rounded-2xl border border-transparent focus-within:bg-white focus-within:border-brand-300 focus-within:ring-4 focus-within:ring-brand-500/10 transition-all">
                      <textarea
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Type a message..."
                        className="w-full bg-transparent border-none focus:ring-0 p-4 resize-none max-h-32 min-h-[44px] text-[15px]"
                        rows={1}
                      />
                    </div>
                    <button className="p-3.5 bg-brand-600 text-white rounded-xl shadow-md hover:bg-brand-700 transition-colors shrink-0 flex items-center justify-center">
                      <Send size={18} className="translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center bg-slate-50 text-slate-400 flex-col gap-4">
                <MessageSquare size={48} className="opacity-20" />
                <p>Select a conversation to start messaging</p>
              </div>
            )}
          </div>

          {/* Right Panel: Conversation Insights */}
          {selectedChat && (
            <div className="hidden xl:flex w-80 flex-col border-l border-slate-200 bg-slate-50 shrink-0 shadow-[-4px_0_15px_-3px_rgba(0,0,0,0.03)] z-10">
              <div className="h-16 px-6 border-b border-slate-200 flex items-center gap-2 bg-white shrink-0">
                <Sparkles size={18} className="text-brand-500" />
                <h2 className="font-bold text-slate-800 text-[15px]">AI Insights</h2>
              </div>
              
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {/* Summary Card */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
                  <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                    <Info size={14} /> Summary
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed font-medium">
                    {selectedChat.insights.summary}
                  </p>
                </div>

                {/* Sentiment */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
                  <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <Smile size={14} /> Sentiment
                  </h3>
                  <div className={clsx(
                    "inline-flex items-center px-3 py-1.5 rounded-lg text-[13px] font-bold capitalize shadow-sm",
                    selectedChat.insights.sentiment === 'positive' && "bg-emerald-50 text-emerald-600 border border-emerald-100",
                    selectedChat.insights.sentiment === 'neutral' && "bg-slate-100 text-slate-600 border border-slate-200",
                    selectedChat.insights.sentiment === 'negative' && "bg-rose-50 text-rose-600 border border-rose-100"
                  )}>
                    <div className={clsx(
                      "w-1.5 h-1.5 rounded-full mr-2",
                      selectedChat.insights.sentiment === 'positive' && "bg-emerald-500",
                      selectedChat.insights.sentiment === 'neutral' && "bg-slate-400",
                      selectedChat.insights.sentiment === 'negative' && "bg-rose-500"
                    )}></div>
                    {selectedChat.insights.sentiment}
                  </div>
                </div>

                {/* Urgency */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
                  <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <AlertCircle size={14} /> Urgency Level
                  </h3>
                  <div className={clsx(
                    "inline-flex items-center px-3 py-1.5 rounded-lg text-[13px] font-bold capitalize shadow-sm border",
                    selectedChat.insights.urgency === 'high' && "bg-rose-500 text-white border-rose-600",
                    selectedChat.insights.urgency === 'medium' && "bg-amber-100 text-amber-700 border-amber-200",
                    selectedChat.insights.urgency === 'low' && "bg-slate-100 text-slate-600 border-slate-200"
                  )}>
                    {selectedChat.insights.urgency}
                  </div>
                </div>

                {/* Category */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
                  <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <Tag size={14} /> Issue Category
                  </h3>
                  <div className="inline-flex items-center px-3 py-1.5 rounded-lg text-[13px] font-bold bg-brand-50 text-brand-700 capitalize border border-brand-100 shadow-sm">
                    {selectedChat.insights.category}
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
        )}

        {activeTab === 'Analytics' && <AnalyticsTab />}

        {activeTab === 'Dashboard' && <DashboardTab />}

        {activeTab === 'Settings' && (
          <div className="flex-1 flex flex-col items-center justify-center bg-slate-50 text-slate-400">
             <Settings size={48} className="opacity-20 mb-4" />
             <p className="font-medium text-slate-500">This view is currently under construction.</p>
          </div>
        )}
      </div>
    </div>
  );
}
