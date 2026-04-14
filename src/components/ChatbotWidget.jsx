import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const DUMMY_RESPONSES = [
  "Hello! I am your AI support assistant. How can I help you today?",
  "I've found your account details. Let me check the status of your recent order.",
  "Your issue has been escalated to our technical team. They will resolve it within 24 hours.",
  "Is there anything else you need assistance with?"
];

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: DUMMY_RESPONSES[0], sender: 'bot', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (e, textOverride = null) => {
    if (e) e.preventDefault();
    const sendText = textOverride || input;
    if (!sendText.trim()) return;

    const newMsg = { id: Date.now(), text: sendText, sender: 'user', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) };
    setMessages(prev => [...prev, newMsg]);
    if (!textOverride) setInput('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const responseText = DUMMY_RESPONSES[Math.floor(Math.random() * (DUMMY_RESPONSES.length - 1)) + 1];
      setMessages(prev => [...prev, { id: Date.now(), text: responseText, sender: 'bot', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        className={`fixed bottom-6 right-6 p-4 rounded-full shadow-2xl transition-all duration-300 z-50 flex items-center justify-center hover:shadow-brand-500/30 hover:-translate-y-1
          ${isOpen ? 'bg-slate-800 hover:bg-slate-900 dark:bg-slate-200 dark:hover:bg-white dark:text-slate-900 text-white' : 'bg-brand-600 hover:bg-brand-700 text-white'}`}
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ opacity: 0, rotate: -90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 90 }}>
              <X size={24} />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ opacity: 0, rotate: 90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: -90 }}>
              <MessageSquare size={24} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-24 right-6 w-[380px] h-[600px] max-h-[80vh] max-w-[calc(100vw-3rem)] rounded-2xl flex flex-col overflow-hidden z-40 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] dark:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]"
          >
            {/* Header */}
            <div className="bg-slate-900 dark:bg-slate-950 text-white p-4 flex items-center shrink-0 border-b border-transparent dark:border-slate-800/80">
              <div className="w-10 h-10 rounded-full bg-brand-500/20 flex items-center justify-center mr-3 border border-brand-500/30">
                <Bot size={20} className="text-brand-400" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Support Assistant</h3>
                <div className="flex items-center text-xs text-brand-300 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 mr-1.5 animate-pulse"></span>
                  Online
                </div>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-900/50 relative">
              {messages.map((msg) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={msg.id} 
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] rounded-2xl p-3 text-sm flex gap-3 flex-col shadow-sm transition-all ${
                    msg.sender === 'user' 
                      ? 'bg-brand-600 text-white rounded-tr-sm' 
                      : 'bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-tl-sm'
                  }`}>
                    <div className="flex gap-3">
                      {msg.sender === 'bot' && (
                        <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                          <Bot size={14} className="text-slate-500 dark:text-slate-300" />
                        </div>
                      )}
                      <span className="leading-relaxed">{msg.text}</span>
                    </div>
                    <span className={`text-[9px] self-end opacity-70 ${msg.sender === 'user' ? 'text-brand-100' : 'text-slate-400'}`}>
                      {msg.time}
                    </span>
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-sm p-4 shadow-sm flex items-center gap-2">
                    <Loader2 size={16} className="text-brand-500 animate-spin" />
                    <span className="text-xs text-slate-500 font-medium">Bot is typing...</span>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shrink-0">
              {/* Suggestion Buttons */}
              <div className="flex gap-2 mb-3 overflow-x-auto pb-1 scrollbar-hide">
                {["Billing Issue", "Technical Support", "General Inquiry"].map(suggestion => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => handleSend(null, suggestion)}
                    className="whitespace-nowrap px-3 py-1.5 bg-brand-50 dark:bg-brand-500/10 hover:bg-brand-100 dark:hover:bg-brand-500/20 text-brand-600 dark:text-brand-400 text-xs font-medium rounded-full transition-colors border border-brand-200 dark:border-brand-500/30 hover:shadow-sm"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSend} className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a message..."
                  className="w-full pl-4 pr-12 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-500/40 focus:border-brand-500 text-sm transition-all"
                />
                <button 
                  type="submit" 
                  disabled={!input.trim() || isTyping}
                  className="absolute right-2 p-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 disabled:opacity-50 disabled:hover:bg-brand-600 transition-all hover:scale-105 active:scale-95 shadow-sm"
                >
                  <Send size={16} />
                </button>
              </form>
              <div className="text-center mt-3 text-[10px] text-slate-400 font-medium">
                Powered by Agentic AI
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
