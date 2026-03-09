import React, { useState, useRef, useEffect } from 'react';
import { Property, ChatMessage } from '../types';
import { Search, Send, Bot, User, Building2, Home, Sparkles, Loader2 } from 'lucide-react';
import Markdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";

interface SidebarProps {
  properties: Property[];
  onSelectProperty: (property: Property) => void;
  initialQuery?: string | null;
  onClearQuery?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ properties, onSelectProperty, initialQuery, onClearQuery }) => {
  const [activeTab, setActiveTab] = useState<'listings' | 'chat'>('listings');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: "Hi! I'm your GeoLease assistant. Looking for a shop or house in Naraingarh? Ask me anything, like 'Find me a shop under 10k'." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialQuery) {
      setActiveTab('chat');
      handleSendMessage(null, initialQuery);
      onClearQuery?.();
    }
  }, [initialQuery]);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent | null, overrideInput?: string) => {
    e?.preventDefault();
    const messageToSend = overrideInput || input;
    if (!messageToSend.trim() || isLoading) return;

    const userMessage = messageToSend.trim();
    if (!overrideInput) setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('Gemini API key is not configured. Please add it to your secrets.');
      }

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          {
            role: "user",
            parts: [{ text: `You are GeoLease Assistant, a local real estate expert for Naraingarh, Haryana. 
            Here is the current property data: ${JSON.stringify(properties)}.
            Answer user queries based on this data. If they ask for something under a certain price, filter the list and tell them about the matching properties.
            Be professional, helpful, and concise. Use Markdown for formatting.
            
            User: ${userMessage}` }]
          }
        ],
      });

      const text = response.text;
      if (text) {
        setMessages(prev => [...prev, { role: 'assistant', content: text }]);
      } else {
        throw new Error('No response from AI');
      }
    } catch (error: any) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: `**Error:** ${error.message || "I'm having trouble connecting right now. Please ensure your Gemini API key is set in the Secrets panel."}` 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full md:w-96 h-full bg-white border-r border-gray-200 flex flex-col shadow-xl z-[1001]">
      <div className="p-6 border-b border-gray-100 bg-white">
        <div className="flex items-center gap-2 mb-6">
          <div className="p-2 bg-google-blue rounded-lg">
            <Building2 className="text-white" size={24} />
          </div>
          <h1 className="text-2xl font-bold text-google-blue tracking-tight">GeoLease</h1>
        </div>

        <div className="flex p-1 bg-gray-100 rounded-xl">
          <button 
            onClick={() => setActiveTab('listings')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-bold transition-all ${
              activeTab === 'listings' ? 'bg-white text-google-blue shadow-sm' : 'text-google-gray hover:text-gray-900'
            }`}
          >
            Listings
          </button>
          <button 
            onClick={() => setActiveTab('chat')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'chat' ? 'bg-white text-google-blue shadow-sm' : 'text-google-gray hover:text-gray-900'
            }`}
          >
            <Sparkles size={14} />
            AI Chat
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'listings' ? (
            <motion.div 
              key="listings"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="p-4 space-y-4"
            >
              {properties.map((property) => (
                <div 
                  key={property.id}
                  onClick={() => onSelectProperty(property)}
                  className="group bg-white border border-gray-100 rounded-2xl p-3 hover:border-google-blue hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className="flex gap-4">
                    <img 
                      src={property.image} 
                      alt={property.title}
                      className="w-24 h-24 rounded-xl object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-1">
                          {property.type === 'shop' ? <Building2 size={12} className="text-blue-500" /> : <Home size={12} className="text-green-500" />}
                          <span className="text-[10px] font-bold uppercase tracking-wider text-google-gray">{property.type}</span>
                        </div>
                        {property.isNew && (
                          <span className="bg-green-100 text-green-700 text-[8px] font-black px-1.5 py-0.5 rounded-full border border-green-200">NEW</span>
                        )}
                      </div>
                      <h3 className="font-bold text-gray-900 truncate group-hover:text-google-blue transition-colors">{property.title}</h3>
                      <p className="text-xs text-google-gray truncate mb-2">{property.address}</p>
                      <div className="flex justify-between items-center">
                        <p className="text-sm font-bold text-google-blue">₹{property.price.toLocaleString()}/mo</p>
                        <p className="text-[10px] text-google-gray font-medium">{property.sqft} sqft</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="chat"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex flex-col h-full"
            >
              <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                      msg.role === 'user' 
                        ? 'bg-google-blue text-white rounded-tr-none' 
                        : 'bg-gray-100 text-gray-800 rounded-tl-none'
                    }`}>
                      <div className="flex items-center gap-2 mb-1 opacity-70">
                        {msg.role === 'user' ? <User size={12} /> : <Bot size={12} />}
                        <span className="text-[10px] font-bold uppercase">{msg.role}</span>
                      </div>
                      <div className="prose prose-sm prose-invert max-w-none">
                        <Markdown>{msg.content}</Markdown>
                      </div>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 p-3 rounded-2xl rounded-tl-none flex items-center gap-2">
                      <Loader2 size={16} className="animate-spin text-google-blue" />
                      <span className="text-xs text-google-gray">Thinking...</span>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>
              <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-100 bg-white">
                <div className="relative">
                  <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about properties..."
                    className="w-full pl-4 pr-12 py-3 bg-gray-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-google-blue transition-all"
                  />
                  <button 
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-google-blue text-white rounded-lg hover:bg-google-blue-dark disabled:opacity-50 disabled:hover:bg-google-blue transition-all"
                  >
                    <Send size={16} />
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
