'use client';

import React, { useState, useRef, useEffect } from 'react';
import { portfolioData } from '@/data/portfolioData';
import { MessageSquare, X, Send, Bot, Sparkles, RefreshCw, Terminal, Heart } from 'lucide-react';

type Emotion = 'waving' | 'thinking' | 'explaining' | 'happy' | 'love' | 'content' | 'surprised';

interface ChatMessage {
  id: string;
  sender: 'mascot' | 'user';
  text: string;
  timestamp: string;
  emotion?: Emotion;
}

export default function MascotChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeEmotion, setActiveEmotion] = useState<Emotion>('waving');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'mascot',
      text: "Hey! 👋 I'm Neko 🐾 — Gourav's interactive mascot and guide. I can answer questions about his Salesforce DevOps role at PwC, research publications, certifications, or projects. What would you like to know?",
      timestamp: 'Just now',
      emotion: 'waving'
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const findAnswerAndEmotion = (question: string): { answer: string; emotion: Emotion } => {
    const qLower = question.toLowerCase();
    
    // Check contact & social
    if (qLower.includes('contact') || qLower.includes('email') || qLower.includes('hire') || qLower.includes('instagram') || qLower.includes('reach')) {
      return {
        answer: portfolioData.mascotKnowledge.find(k => k.keywords.includes('contact'))?.answer ||
          "You can reach Gourav directly via email at gouravpragvamsa12112002@gmail.com, call him at +91 9347324874, or connect on LinkedIn and Instagram (@wrycathedral)!",
        emotion: 'love'
      };
    }

    // Check PwC & Salesforce DevOps
    if (qLower.includes('pwc') || qLower.includes('salesforce') || qLower.includes('devops') || qLower.includes('work') || qLower.includes('role')) {
      return {
        answer: portfolioData.mascotKnowledge[0].answer,
        emotion: 'explaining'
      };
    }

    // Check Research & Publications
    if (qLower.includes('research') || qLower.includes('paper') || qLower.includes('step') || qLower.includes('roughness') || qLower.includes('publication')) {
      return {
        answer: portfolioData.mascotKnowledge[1].answer,
        emotion: 'happy'
      };
    }

    // Check Education
    if (qLower.includes('education') || qLower.includes('college') || qLower.includes('gitam') || qLower.includes('cgpa')) {
      return {
        answer: portfolioData.mascotKnowledge[2].answer,
        emotion: 'happy'
      };
    }

    // Check Certifications
    if (qLower.includes('cert') || qLower.includes('claude') || qLower.includes('coursera') || qLower.includes('google') || qLower.includes('ibm')) {
      return {
        answer: portfolioData.mascotKnowledge[4].answer,
        emotion: 'explaining'
      };
    }

    // Check Skills
    if (qLower.includes('skill') || qLower.includes('stack') || qLower.includes('python') || qLower.includes('apex') || qLower.includes('tools')) {
      return {
        answer: portfolioData.mascotKnowledge[3].answer,
        emotion: 'explaining'
      };
    }

    // Check Hobbies / Interests
    if (qLower.includes('interest') || qLower.includes('hobby') || qLower.includes('music') || qLower.includes('keyboard') || qLower.includes('book')) {
      return {
        answer: portfolioData.mascotKnowledge[6].answer,
        emotion: 'content'
      };
    }

    // Fallback check
    return {
      answer: "I don't have that specific detail indexed, but Gourav would love to connect directly! Email him at gouravpragvamsa12112002@gmail.com or connect on LinkedIn and Instagram (@wrycathedral).",
      emotion: 'content'
    };
  };

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    setActiveEmotion('thinking'); // React dynamically to prompt!

    setTimeout(() => {
      const { answer, emotion } = findAnswerAndEmotion(query);
      setActiveEmotion(emotion); // Switch to responsive emotion!

      const mascotMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'mascot',
        text: answer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        emotion: emotion
      };
      setMessages(prev => [...prev, mascotMsg]);
      setIsTyping(false);
    }, 600);
  };

  const getSpriteSrc = (emotion: Emotion) => {
    return `./avatar_sprites/${emotion}.png`;
  };

  const quickQuestions = [
    "💼 What does Gourav do at PwC?",
    "📄 Tell me about his research papers",
    "📜 Certifications (Salesforce & Claude)",
    "⚡ What is his tech stack?",
    "🎵 What are his interests & hobbies?",
    "📬 How can I contact him?"
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {!isOpen && (
        <button
          onClick={() => {
            setIsOpen(true);
            setActiveEmotion('waving');
          }}
          className="group relative flex items-center gap-3 bg-white border-2 border-forest-900 p-2 pr-4 rounded-full shadow-coder-lg hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-coder transition-all"
          aria-label="Open Interactive Chat"
        >
          <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-forest-900 bg-sage-200 flex items-center justify-center">
            <img
              src={getSpriteSrc(activeEmotion)}
              alt="Neko Avatar"
              className="w-full h-full object-contain p-0.5 group-hover:scale-105 transition-transform"
            />
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-forest-900 rounded-full" />
          </div>
          <div className="text-left font-mono">
            <div className="text-xs font-black text-forest-900 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-sienna-600 animate-spin" />
              <span>Neko</span>
            </div>
            <div className="text-[11px] text-moss-600 font-bold">Ask about profile</div>
          </div>
        </button>
      )}

      {isOpen && (
        <div className="w-[360px] sm:w-[410px] h-[550px] max-h-[85vh] flex flex-col bg-sage-100 border-2 border-forest-900 rounded-2xl shadow-coder-lg overflow-hidden animate-in fade-in zoom-in-95 duration-150">
          
          {/* Header with Interactive Emotion Reaction */}
          <div className="flex items-center justify-between px-4 py-3 bg-white border-b-2 border-forest-900">
            <div className="flex items-center gap-3">
              <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-forest-900 bg-sage-200 shadow-sm transition-all transform hover:scale-110 flex items-center justify-center">
                <img
                  src={getSpriteSrc(activeEmotion)}
                  alt="Neko"
                  className="w-full h-full object-contain p-0.5 transition-opacity duration-200"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-forest-900 rounded-full" />
              </div>
              <div>
                <div className="text-sm font-black text-forest-900 font-mono flex items-center gap-1.5">
                  <span>Neko</span>
                  <span className="text-[10px] bg-sienna-600 text-white px-1.5 py-0.2 rounded border border-forest-900 font-bold uppercase">
                    {activeEmotion}
                  </span>
                </div>
                <div className="text-[11px] font-mono text-moss-600 font-bold">Interactive Bio Guide</div>
              </div>
            </div>
            
            <div className="flex items-center gap-1">
              <button
                onClick={() => {
                  setActiveEmotion('waving');
                  setMessages([
                    {
                      id: 'welcome-reset',
                      sender: 'mascot',
                      text: "Chat reset! What else would you like to explore about Gourav's background, research, or projects?",
                      timestamp: 'Just now',
                      emotion: 'waving'
                    }
                  ]);
                }}
                className="p-1.5 text-forest-900 hover:bg-sage-200 rounded-lg transition"
                title="Reset conversation"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-forest-900 hover:bg-sage-200 rounded-lg transition"
                title="Close chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Interactive Emotion Bar */}
          <div className="px-3 py-1.5 bg-sage-200 border-b border-forest-900/20 flex items-center justify-between text-[11px] font-mono font-bold text-forest-900/80">
            <span>Avatar Reaction:</span>
            <div className="flex gap-1.5">
              {(['waving', 'thinking', 'explaining', 'happy', 'love'] as Emotion[]).map((emo) => (
                <button
                  key={emo}
                  onClick={() => setActiveEmotion(emo)}
                  className={`px-1.5 py-0.5 rounded border border-forest-900 text-[10px] capitalize transition ${
                    activeEmotion === emo ? 'bg-forest-900 text-white' : 'bg-white hover:bg-sage-100'
                  }`}
                >
                  {emo}
                </button>
              ))}
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'mascot' && (
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-forest-900 flex-shrink-0 mt-0.5 bg-white shadow-sm flex items-center justify-center">
                    <img
                      src={getSpriteSrc(msg.emotion || 'waving')}
                      alt="Emotion"
                      className="w-full h-full object-contain p-0.5"
                    />
                  </div>
                )}
                <div
                  className={`max-w-[82%] px-3.5 py-2.5 rounded-xl text-xs sm:text-[13px] leading-relaxed border-2 border-forest-900 shadow-coder ${
                    msg.sender === 'user'
                      ? 'bg-sienna-600 text-white font-medium'
                      : 'bg-white text-forest-900 font-medium'
                  }`}
                >
                  <p>{msg.text}</p>
                  <span className={`block text-[10px] font-mono mt-1 text-right font-bold ${msg.sender === 'user' ? 'text-sage-200' : 'text-forest-900/60'}`}>
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2.5 items-center text-forest-900 text-xs">
                <div className="w-8 h-8 rounded-full overflow-hidden border border-forest-900 flex-shrink-0 bg-white flex items-center justify-center">
                  <img src="./avatar_sprites/thinking.png" alt="Thinking" className="w-full h-full object-contain p-0.5" />
                </div>
                <div className="flex gap-1 bg-white border-2 border-forest-900 px-3 py-2 rounded-xl shadow-coder">
                  <span className="w-1.5 h-1.5 bg-forest-900 rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-forest-900 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 bg-forest-900 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions Chips */}
          <div className="px-3 py-2 border-t-2 border-forest-900/30 bg-white overflow-x-auto whitespace-nowrap flex gap-1.5 scrollbar-none">
            {quickQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="text-[11px] font-mono font-bold bg-sage-100 hover:bg-forest-900 hover:text-white text-forest-900 border border-forest-900 px-2.5 py-1 rounded-lg transition-all flex-shrink-0"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div className="p-3 bg-white border-t-2 border-forest-900 flex gap-2 items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                if (e.target.value.length > 0 && activeEmotion !== 'thinking') {
                  setActiveEmotion('thinking');
                }
              }}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask anything about Gourav..."
              className="flex-1 bg-sage-50 border-2 border-forest-900 focus:border-sienna-600 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-forest-900 placeholder-forest-900/50 focus:outline-none font-medium"
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim()}
              className="p-2.5 bg-forest-900 hover:bg-forest-800 disabled:opacity-40 text-white rounded-xl border-2 border-forest-900 shadow-coder hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition"
              aria-label="Send message"
            >
              <Send className="w-4 h-4 text-sienna-500" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
