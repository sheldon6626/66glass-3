import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Clock, User, Mail, MessageCircle, CheckCircle2 } from 'lucide-react';

type Message = {
  id: string;
  text: string;
  sender: 'user' | 'agent' | 'system';
  timestamp: Date;
};

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isOffline, setIsOffline] = useState(false); // Toggle for demo purposes
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hi there! 👋 Welcome to 66glass. How can we help with your architectural glass needs today?',
      sender: 'agent',
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  
  // Offline form state
  const [offlineName, setOfflineName] = useState('');
  const [offlineEmail, setOfflineEmail] = useState('');
  const [offlineMessage, setOfflineMessage] = useState('');
  const [offlineSubmitted, setOfflineSubmitted] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newUserMsg: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newUserMsg]);
    setInputValue('');

    // Simulate agent typing and response
    setTimeout(() => {
      setMessages((prev) => [...prev, {
        id: Date.now().toString(),
        text: 'Thank you for your message. A sales representative will be with you shortly. Could you provide your project location and estimated glass quantity?',
        sender: 'agent',
        timestamp: new Date(),
      }]);
    }, 1500);
  };

  const handleOfflineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!offlineName.trim() || !offlineEmail.trim() || !offlineMessage.trim()) return;
    
    setOfflineSubmitted(true);
    // In a real app, this would send an API request to the backend
  };

  return (
    <>
      {/* Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <AnimatePresence>
          {!isOpen && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(true)}
              aria-label="Open live chat"
              className="w-14 h-14 bg-blue-600 rounded-full shadow-xl flex items-center justify-center text-white hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600"
            >
              <MessageSquare className="w-6 h-6" />
              {/* Notification dot */}
              <span className="absolute top-0 right-0 block h-3.5 w-3.5 rounded-full bg-red-500 ring-2 ring-white"></span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 sm:bottom-24 sm:right-6 w-[calc(100vw-3rem)] sm:w-96 bg-white rounded-2xl shadow-2xl overflow-hidden z-50 flex flex-col h-[550px] max-h-[80vh] border border-slate-100"
          >
            {/* Header */}
            <div className="bg-blue-600 p-4 text-white flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg leading-tight">66glass Sales</h3>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className={`w-2 h-2 rounded-full ${isOffline ? 'bg-amber-400' : 'bg-green-400'}`}></span>
                      <span className="text-xs text-blue-100 font-medium">
                        {isOffline ? 'Offline - Leave a message' : 'Online - Replies instantly'}
                      </span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  aria-label="Close live chat"
                  className="text-blue-100 hover:text-white transition-colors focus:outline-none p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              {/* Demo Toggle - Just for demonstration purposes */}
              <div className="mt-3 flex items-center justify-between bg-blue-700/50 rounded-lg p-2 text-xs">
                <span className="text-blue-100">Demo Mode:</span>
                <button 
                  onClick={() => setIsOffline(!isOffline)}
                  className="px-2 py-1 bg-white/10 hover:bg-white/20 rounded text-white transition-colors"
                >
                  Switch to {isOffline ? 'Online' : 'Offline'}
                </button>
              </div>
            </div>

            {/* Body */}
            {isOffline ? (
              /* Offline Form */
              <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
                {offlineSubmitted ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8 text-green-600" />
                    </div>
                    <h4 className="text-xl font-bold text-slate-900">Message Sent!</h4>
                    <p className="text-slate-600">
                      Thank you for reaching out. Our sales team will contact you at <strong>{offlineEmail}</strong> within 12 hours.
                    </p>
                    <button 
                      onClick={() => {
                        setOfflineSubmitted(false);
                        setOfflineMessage('');
                      }}
                      className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleOfflineSubmit} className="space-y-4">
                    <div className="text-center mb-6">
                      <Clock className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                      <h4 className="text-lg font-semibold text-slate-900">We're currently away</h4>
                      <p className="text-sm text-slate-600 mt-1">
                        Please leave your details and requirements. We'll get back to you as soon as we're back online.
                      </p>
                    </div>
                    
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Name *</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <User className="h-4 w-4 text-slate-400" />
                        </div>
                        <input 
                          type="text" 
                          required
                          value={offlineName}
                          onChange={(e) => setOfflineName(e.target.value)}
                          className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm" 
                          placeholder="John Doe"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Email *</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Mail className="h-4 w-4 text-slate-400" />
                        </div>
                        <input 
                          type="email" 
                          required
                          value={offlineEmail}
                          onChange={(e) => setOfflineEmail(e.target.value)}
                          className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm" 
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Message *</label>
                      <textarea 
                        required
                        rows={4}
                        value={offlineMessage}
                        onChange={(e) => setOfflineMessage(e.target.value)}
                        className="block w-full p-3 border border-slate-200 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm resize-none" 
                        placeholder="How can we help you?"
                      />
                    </div>
                    
                    <button 
                      type="submit"
                      className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors flex justify-center items-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            ) : (
              /* Online Chat */
              <div className="flex-1 flex flex-col bg-slate-50 overflow-hidden">
                <div className="flex-1 p-4 overflow-y-auto space-y-4">
                  {messages.map((msg) => (
                    <div 
                      key={msg.id} 
                      className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div 
                        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                          msg.sender === 'user' 
                            ? 'bg-blue-600 text-white rounded-br-sm' 
                            : 'bg-white text-slate-800 border border-slate-100 shadow-sm rounded-bl-sm'
                        }`}
                      >
                        {msg.text}
                        <div className={`text-[10px] mt-1 text-right ${msg.sender === 'user' ? 'text-blue-200' : 'text-slate-400'}`}>
                          {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
                
                {/* Input Area */}
                <div className="p-3 bg-white border-t border-slate-100">
                  <form onSubmit={handleSendMessage} className="flex items-end gap-2">
                    <textarea
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage(e);
                        }
                      }}
                      placeholder="Type your message..."
                      className="flex-1 max-h-32 min-h-[44px] p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm bg-slate-50"
                      rows={1}
                    />
                    <button 
                      type="submit"
                      disabled={!inputValue.trim()}
                      className="w-11 h-11 flex-shrink-0 bg-blue-600 text-white rounded-xl flex items-center justify-center hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send className="w-5 h-5 ml-0.5" />
                    </button>
                  </form>
                  <div className="text-center mt-2">
                    <span className="text-[10px] text-slate-400">Powered by 66glass Support</span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
