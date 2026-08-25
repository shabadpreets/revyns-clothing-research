import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, 
  X, 
  Send, 
  Sparkles, 
  ChevronDown, 
  Minimize2, 
  Maximize2,
  Tag,
  Loader2,
  Bot,
  User
} from 'lucide-react';
import { ChatMessage, OutfitRecommendation } from '../types';

interface FloatingChatProps {
  currentOutfit?: OutfitRecommendation | null;
}

export const FloatingChat: React.FC<FloatingChatProps> = ({ currentOutfit }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Hello! I am your Revyns AI Fashion Stylist. Ask me anything about outfit pairings, color theory, footwear, or how to elevate what you are wearing.',
      timestamp: Date.now(),
      suggestedActions: [
        'What should I wear to a wedding?',
        'How can I style these jeans?',
        'Suggest different footwear',
        'Make my outfit more formal'
      ]
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // When current outfit changes, add contextual message
  useEffect(() => {
    if (currentOutfit && isOpen) {
      const outfitContextMsg: ChatMessage = {
        id: `context-${Date.now()}`,
        sender: 'assistant',
        text: `I notice you're looking at "${currentOutfit.name}" (${currentOutfit.style} for ${currentOutfit.occasion}). How would you like to refine or accessorize this look?`,
        timestamp: Date.now(),
        outfitContext: currentOutfit.name,
        suggestedActions: [
          'Suggest alternative shoes',
          'Give me a casual alternative',
          'What jewelry or watch pairs best?',
          'How to adapt this for colder weather?'
        ]
      };
      setMessages(prev => [...prev, outfitContextMsg]);
    }
  }, [currentOutfit?.id]);

  const handleSendMessage = async (textToSend?: string) => {
    const messageText = textToSend || input.trim();
    if (!messageText || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: messageText,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: messageText,
          outfitContext: currentOutfit ? {
            name: currentOutfit.name,
            style: currentOutfit.style,
            occasion: currentOutfit.occasion,
            items: currentOutfit.items,
            colors: currentOutfit.colors
          } : null
        })
      });

      if (!res.ok) throw new Error('Chat API failed');
      const data = await res.json();

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        text: data.reply || 'Here are some thoughtful styling pointers for your question.',
        timestamp: Date.now(),
        suggestedActions: data.suggestedActions || [
          'Suggest different shoes',
          'Make this more formal',
          'Color alternatives'
        ]
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          sender: 'assistant',
          text: 'To style this effortlessly, prioritize complementary neutrals (navy, off-white, olive) and balance silhouettes: pair relaxed tops with tailored bottoms or vice versa.',
          timestamp: Date.now(),
          suggestedActions: ['Suggest shoes', 'Color tips', 'Casual alternatives']
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Minimized Floating Button */}
      {!isOpen && (
        <button
          id="open-revyns-chat-btn"
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-zinc-900 border border-violet-500/40 text-white shadow-2xl shadow-violet-950/60 hover:bg-zinc-800 hover:border-violet-400 hover:scale-105 active:scale-95 transition-all"
        >
          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-white animate-pulse" />
          </div>
          <div className="flex flex-col items-start pr-1">
            <span className="text-xs font-bold tracking-wide">Ask Revyns AI</span>
            <span className="text-[10px] text-violet-300 font-mono">Personal Stylist</span>
          </div>
          {currentOutfit && (
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-ping"></span>
          )}
        </button>
      )}

      {/* Expanded Chat Drawer / Popover */}
      {isOpen && (
        <div className="w-[340px] sm:w-[400px] h-[520px] rounded-2xl bg-[#0e0e12] border border-zinc-700/80 shadow-2xl shadow-black/90 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          
          {/* Header */}
          <div className="p-3.5 bg-gradient-to-r from-zinc-900 to-[#18181f] border-b border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white flex items-center gap-1.5 font-brand">
                  REVYNS STYLIST
                  <span className="text-[9px] bg-violet-500/20 text-violet-300 border border-violet-500/30 px-1 py-0.2 rounded font-mono">AI 3.7</span>
                </h3>
                <p className="text-[10px] text-zinc-400">Contextual fashion assistant</p>
              </div>
            </div>

            <button
              id="close-revyns-chat-btn"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Outfit Context Banner if present */}
          {currentOutfit && (
            <div className="px-3 py-1.5 bg-violet-950/40 border-b border-violet-900/40 flex items-center justify-between text-[11px] text-violet-300">
              <div className="flex items-center gap-1.5 truncate">
                <Tag className="w-3 h-3 text-violet-400 flex-shrink-0" />
                <span className="truncate">Context: <strong className="text-white">{currentOutfit.name}</strong></span>
              </div>
              <span className="text-[9px] uppercase tracking-wider font-mono text-violet-400 bg-violet-900/60 px-1.5 py-0.2 rounded flex-shrink-0">
                {currentOutfit.style}
              </span>
            </div>
          )}

          {/* Messages Feed */}
          <div className="flex-1 p-3.5 overflow-y-auto space-y-3">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div key={msg.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                  <div className={`flex gap-2 max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] ${
                      isUser ? 'bg-zinc-700 text-zinc-300' : 'bg-violet-600 text-white'
                    }`}>
                      {isUser ? <User className="w-3 h-3" /> : <Bot className="w-3 h-3" />}
                    </div>
                    
                    <div className={`p-2.5 rounded-2xl text-xs leading-relaxed ${
                      isUser 
                        ? 'bg-violet-600 text-white rounded-tr-none' 
                        : 'bg-zinc-800/90 text-zinc-200 border border-zinc-700/50 rounded-tl-none'
                    }`}>
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                    </div>
                  </div>

                  {/* Quick Suggested Prompt Chips */}
                  {msg.suggestedActions && msg.suggestedActions.length > 0 && !isUser && (
                    <div className="flex flex-wrap gap-1.5 mt-2 ml-7">
                      {msg.suggestedActions.map((action, idx) => (
                        <button
                          key={idx}
                          id={`chat-chip-${msg.id}-${idx}`}
                          onClick={() => handleSendMessage(action)}
                          className="text-[10px] px-2 py-1 rounded-full bg-zinc-900/90 hover:bg-violet-950/60 text-zinc-300 hover:text-violet-300 border border-zinc-800 hover:border-violet-500/40 transition-all text-left"
                        >
                          {action}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-violet-300 py-1">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-violet-400" />
                <span>Revyns Stylist is curating response...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input */}
          <div className="p-3 bg-zinc-900/90 border-t border-zinc-800 flex items-center gap-2">
            <input
              id="revyns-chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={currentOutfit ? `Ask about "${currentOutfit.name}"...` : "Ask a styling question..."}
              className="flex-1 bg-zinc-950 border border-zinc-800 focus:border-violet-500 focus:outline-none rounded-xl px-3 py-2 text-xs text-white placeholder-zinc-500"
            />
            <button
              id="revyns-chat-send-btn"
              onClick={() => handleSendMessage()}
              disabled={!input.trim() || loading}
              className="p-2 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-40 text-white transition-colors flex-shrink-0"
              aria-label="Send message"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      )}
    </div>
  );
};
