import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, Sparkles, X, Brain, User, Loader2 } from 'lucide-react';
import { useResearch } from '../contexts/ResearchContext';

const AIChatAssistant: React.FC = () => {
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'ai', text: string }[]>([]);
  const { report, refineReport, isLoading, isChatOpen, setIsChatOpen } = useResearch();
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatHistory]);

  if (!report || !isChatOpen) return null;

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || isLoading) return;

    const userMessage = message.trim();
    setMessage('');
    setChatHistory(prev => [...prev, { role: 'user', text: userMessage }]);

    try {
      await refineReport(userMessage);
      setChatHistory(prev => [...prev, { role: 'ai', text: 'I have analyzed the report and applied the changes you requested.' }]);
    } catch (error) {
      setChatHistory(prev => [...prev, { role: 'ai', text: 'Sorry, I encountered an error while trying to refine the report.' }]);
    }
  };

  return (
    <div className="fixed top-32 right-8 z-[60] flex flex-col items-end">
      {/* Chat Window */}
      <div className="w-[400px] h-[550px] bg-slate-900/95 backdrop-blur-2xl border border-slate-700/50 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden animate-in slide-in-from-top-10 duration-300">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-gradient-to-r from-cyan-600/10 to-blue-600/10">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-2 rounded-xl shadow-lg">
              <Sparkles size={18} className="text-white" />
            </div>
            <div>
              <h3 className="text-white font-bold">AI Assistant</h3>
              <p className="text-xs text-slate-400 font-medium tracking-wider uppercase">Refining Document</p>
            </div>
          </div>
          <button 
            onClick={() => setIsChatOpen(false)}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all"
          >
            <X size={20} />
          </button>
        </div>

        {/* Messages Area */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent"
        >
          {chatHistory.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <div className="w-16 h-16 bg-slate-800/50 rounded-2xl flex items-center justify-center mb-4">
                <Brain className="text-cyan-400 w-8 h-8" />
              </div>
              <h4 className="text-white font-bold mb-2">Refine this report</h4>
              <p className="text-sm text-slate-400">
                Ask me to rewrite sections, add more data, or fix any gaps in the report.
              </p>
            </div>
          )}
          
          {chatHistory.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${
                  msg.role === 'user' ? 'bg-slate-700' : 'bg-cyan-600/20'
                }`}>
                  {msg.role === 'user' ? <User size={14} className="text-white" /> : <Brain size={14} className="text-cyan-400" />}
                </div>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-slate-800/50 text-slate-200 border border-slate-700/50 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-800/50 border border-slate-700/50 p-4 rounded-2xl rounded-tl-none flex items-center gap-3">
                <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
                <span className="text-sm text-slate-400">Synthesizing changes...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <form onSubmit={handleSendMessage} className="p-6 border-t border-slate-800">
          <div className="relative">
            <input 
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="E.g. Add a section about market risks"
              className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl py-3 pl-4 pr-12 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/50 transition-all"
              disabled={isLoading}
            />
            <button 
              type="submit"
              disabled={!message.trim() || isLoading}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={16} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AIChatAssistant;
