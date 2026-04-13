import { useState, useRef, useEffect } from 'react';
import { useInterviewStore } from '../store/useInterviewStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Cpu } from 'lucide-react';

export default function ChatInterface() {
  const [input, setInput] = useState('');
  const messages = useInterviewStore(state => state.messages);
  const isTyping = useInterviewStore(state => state.isTyping);
  const sendMessage = useInterviewStore(state => state.sendMessage);
  
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;
    sendMessage(input);
    setInput('');
  };

  return (
    <div className="flex flex-col h-full absolute inset-0">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-cyber">
        <AnimatePresence>
          {messages.map((msg, i) => {
            const isAI = msg.role === 'interviewer';
            return (
              <motion.div
                key={msg._id || i}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex ${isAI ? 'justify-start' : 'justify-end'}`}
              >
                <div className={`max-w-[80%] rounded-2xl p-4 ${
                  isAI 
                  ? 'bg-cyber-dark border border-cyber-accent/30 text-gray-200' 
                  : 'bg-cyber-accent/10 border border-cyber-accent text-white'
                }`}>
                  {isAI && (
                    <div className="flex items-center gap-2 mb-2 text-cyber-accent text-xs font-mono">
                      <Cpu size={14} /> AI_INTERVIEWER
                    </div>
                  )}
                  <div className="whitespace-pre-wrap leading-relaxed text-sm">
                    {msg.content}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
             <div className="bg-cyber-dark border border-cyber-accent/30 rounded-2xl p-4 text-cyber-accent flex items-center gap-2 text-sm font-mono tracking-widest">
                <Cpu size={14} className="animate-pulse" />
                ANALYZING_RESPONSE<span className="animate-pulse">...</span>
             </div>
          </motion.div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-cyber-accent/20 bg-cyber-darker">
        <form onSubmit={handleSubmit} className="flex gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your answer here..."
            className="flex-1 bg-cyber-dark border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyber-accent focus:shadow-cyber-neon transition-all font-mono"
            disabled={isTyping}
          />
          <button 
            type="submit" 
            disabled={!input.trim() || isTyping}
            className="glass-button p-4 rounded-lg flex items-center justify-center disabled:opacity-50"
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
}
