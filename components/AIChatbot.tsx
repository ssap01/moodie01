
import React, { useState, useRef, useEffect } from 'react';
import { chatWithAI } from '../services/gemini';

interface Message {
  text: string;
  isAi: boolean;
}

const AIChatbot: React.FC<{ userPrefs: string[] }> = ({ userPrefs }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { text: "Welcome to Moodie Curations. How may I guide your cinematic journey today?", isAi: true }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput("");
    setMessages(prev => [...prev, { text: userMsg, isAi: false }]);
    setLoading(true);

    try {
      const response = await chatWithAI(userMsg, userPrefs);
      setMessages(prev => [...prev, { text: response, isAi: true }]);
    } catch (e) {
      setMessages(prev => [...prev, { text: "Forgive me, my connection to the arts is momentarily severed.", isAi: true }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[100]">
      {isOpen ? (
        <div className="w-[calc(100vw-3rem)] sm:w-80 md:w-96 bg-[#D8D5CF] border border-black/10 shadow-[0_20px_50px_rgba(0,0,0,0.1)] flex flex-col animate-slideUp overflow-hidden max-h-[75vh]">
          {/* Subtle marble texture overlay for the chat window */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/marble.png')]"></div>
          
          <div className="relative p-5 border-b border-black/5 flex justify-between items-center bg-white/20 backdrop-blur-sm">
            <div>
              <h3 className="serif text-xs uppercase tracking-widest font-bold">Curator Assistant</h3>
              <p className="text-[8px] uppercase tracking-[0.2em] opacity-40">AI-Powered Perception</p>
            </div>
            <button onClick={() => setIsOpen(false)} className="opacity-40 hover:opacity-100 transition-opacity p-1">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          </div>
          
          <div ref={scrollRef} className="relative flex-1 h-80 md:h-[450px] overflow-y-auto p-6 space-y-8 scroll-smooth">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.isAi ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[90%] md:max-w-[85%] p-5 text-[11px] md:text-xs leading-relaxed shadow-sm ${
                  m.isAi 
                    ? 'bg-white/40 italic serif border-l border-black/5' 
                    : 'bg-black text-[#D8D5CF] uppercase tracking-wider font-light'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white/40 italic serif p-5 text-[11px] md:text-xs animate-pulse border-l border-black/5">
                  Consulting the collective archives...
                </div>
              </div>
            )}
          </div>

          <div className="relative p-5 border-t border-black/5 flex gap-3 bg-white/10 backdrop-blur-sm">
            <input 
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && handleSend()}
              placeholder="Inquire about a masterpiece..."
              className="flex-1 bg-transparent border-b border-black/10 py-2 text-[11px] md:text-xs focus:outline-none placeholder:opacity-30 placeholder:italic"
            />
            <button 
              onClick={handleSend} 
              className="p-2 opacity-40 hover:opacity-100 transition-all hover:translate-x-1"
              disabled={loading}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M5 12h14m-7-7l7 7-7 7"/></svg>
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="group relative flex flex-col items-center justify-center"
        >
          {/* Label that appears on hover */}
          <span className="absolute right-full mr-6 text-[9px] tracking-[0.4em] uppercase opacity-0 group-hover:opacity-40 transition-all duration-500 whitespace-nowrap pointer-events-none translate-x-4 group-hover:translate-x-0">
            Cinema Curator
          </span>
          
          {/* Main Button Trigger */}
          <div className="w-14 h-14 md:w-16 md:h-16 bg-black text-[#D8D5CF] rounded-full flex items-center justify-center shadow-2xl hover:scale-105 transition-all duration-500 active:scale-95 border border-white/5">
            <span className="serif text-xl italic font-light">M</span>
            
            {/* Pulsing ring effect */}
            <div className="absolute inset-0 rounded-full border border-black animate-ping opacity-10 pointer-events-none"></div>
          </div>
        </button>
      )}
    </div>
  );
};

export default AIChatbot;
