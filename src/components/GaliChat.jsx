import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Send, Sparkles, Moon, Sun, Zap, ShieldCheck, RefreshCcw, LogOut } from 'lucide-react';
import { nanoid } from 'nanoid';
import { sendAgentMessage } from '../services/agent.js';
import { createSessionId } from '../utils/config.js';

export default function GaliChat({ user, onLogout, config }) {
  const [messages, setMessages] = useState([
    {
      id: nanoid(),
      role: 'assistant',
      content: "Hello! I'm Gali, your AI companion. How can I assist you today?",
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [sessionId, setSessionId] = useState(() => createSessionId());
  const messagesEndRef = useRef(null);

  const sessionLabel = useMemo(() => `${sessionId.slice(0, 8)}...`, [sessionId]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const timestamp = new Date().toISOString();
    const userMessage = {
      id: nanoid(),
      role: 'user',
      content: input,
      timestamp,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    const assistantId = nanoid();
    let assembled = '';

    setMessages((prev) => [
      ...prev,
      {
        id: assistantId,
        role: 'assistant',
        content: '',
        timestamp: new Date().toISOString(),
      },
    ]);

    await sendAgentMessage(userMessage.content, {
      delay: 12,
      onToken: (token) => {
        assembled += token;
        setMessages((prev) =>
          prev.map((message) =>
            message.id === assistantId ? { ...message, content: assembled } : message,
          ),
        );
      },
    });

    setIsTyping(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const resetSession = () => {
    setMessages([
      {
        id: nanoid(),
        role: 'assistant',
        content: "New session started. Ask me anything!",
        timestamp: new Date().toISOString(),
      },
    ]);
    setSessionId(createSessionId());
  };

  const headerBg = isDark ? 'bg-slate-800/50' : 'bg-white/50';
  const borderColor = isDark ? 'border-blue-500/20' : 'border-blue-200';

  return (
    <div
      className={`min-h-screen transition-all duration-500 ${
        isDark
          ? 'bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900'
          : 'bg-gradient-to-br from-blue-50 via-cyan-50 to-sky-50'
      }`}
    >
      <div className={`${headerBg} backdrop-blur-lg border-b ${borderColor} sticky top-0 z-10`}>
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`w-12 h-12 rounded-full ${
                isDark
                  ? 'bg-gradient-to-br from-blue-500 to-cyan-500'
                  : 'bg-gradient-to-br from-blue-400 to-cyan-400'
              } flex items-center justify-center shadow-lg animate-pulse`}
            >
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>Gali</h1>
              <p className={`text-sm ${isDark ? 'text-blue-300' : 'text-blue-600'}`}>
                Your AI Companion • Session {sessionLabel}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`hidden md:flex items-center gap-2 px-3 py-2 rounded-full text-xs border ${borderColor} ${
                isDark ? 'bg-slate-800/60 text-blue-100' : 'bg-white/70 text-blue-700'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <div className="flex flex-col leading-tight">
                <span className="font-semibold">Authenticated</span>
                <span>{user?.email || 'demo user'}</span>
              </div>
            </div>

            <button
              onClick={resetSession}
              className={`p-3 rounded-full ${
                isDark ? 'bg-slate-700 hover:bg-slate-600' : 'bg-white hover:bg-gray-100'
              } transition-all duration-300 shadow-lg`}
              title="Reset session"
            >
              <RefreshCcw className="w-5 h-5 text-cyan-400" />
            </button>

            <button
              onClick={() => setIsDark(!isDark)}
              className={`p-3 rounded-full ${
                isDark ? 'bg-slate-700 hover:bg-slate-600' : 'bg-white hover:bg-gray-100'
              } transition-all duration-300 shadow-lg`}
              title="Toggle theme"
            >
              {isDark ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
            </button>

            <button
              onClick={onLogout}
              className={`p-3 rounded-full ${
                isDark ? 'bg-rose-500/80 hover:bg-rose-500' : 'bg-rose-100 hover:bg-rose-200'
              } transition-all duration-300 shadow-lg text-white`}
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8 h-[calc(100vh-180px)] overflow-y-auto">
        <div className="space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
            >
              <div className={`flex gap-3 max-w-[80%] ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg ${
                    message.role === 'user'
                      ? isDark
                        ? 'bg-gradient-to-br from-sky-500 to-indigo-500'
                        : 'bg-gradient-to-br from-sky-400 to-indigo-400'
                      : isDark
                        ? 'bg-gradient-to-br from-blue-500 to-cyan-500'
                        : 'bg-gradient-to-br from-blue-400 to-cyan-400'
                  }`}
                >
                  {message.role === 'user' ? (
                    <Zap className="w-5 h-5 text-white" />
                  ) : (
                    <Sparkles className="w-5 h-5 text-white" />
                  )}
                </div>

                <div
                  className={`rounded-2xl p-4 shadow-xl ${
                    message.role === 'user'
                      ? isDark
                        ? 'bg-gradient-to-br from-sky-600 to-indigo-600 text-white'
                        : 'bg-gradient-to-br from-sky-500 to-indigo-500 text-white'
                      : isDark
                        ? 'bg-slate-800/80 backdrop-blur-lg text-white border border-blue-500/20'
                        : 'bg-white/80 backdrop-blur-lg text-slate-800 border border-blue-200'
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content || '...'}</p>
                  <p
                    className={`text-xs mt-2 ${
                      message.role === 'user' ? 'text-sky-100' : isDark ? 'text-blue-300' : 'text-blue-600'
                    }`}
                  >
                    {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start animate-fadeIn">
              <div className="flex gap-3 max-w-[80%]">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg ${
                    isDark ? 'bg-gradient-to-br from-blue-500 to-cyan-500' : 'bg-gradient-to-br from-blue-400 to-cyan-400'
                  }`}
                >
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div
                  className={`rounded-2xl p-4 shadow-xl ${
                    isDark
                      ? 'bg-slate-800/80 backdrop-blur-lg border border-blue-500/20'
                      : 'bg-white/80 backdrop-blur-lg border border-blue-200'
                  }`}
                >
                  <div className="flex gap-1">
                    <div
                      className={`w-2 h-2 rounded-full ${isDark ? 'bg-blue-400' : 'bg-blue-600'} animate-bounce`}
                      style={{ animationDelay: '0ms' }}
                    ></div>
                    <div
                      className={`w-2 h-2 rounded-full ${isDark ? 'bg-blue-400' : 'bg-blue-600'} animate-bounce`}
                      style={{ animationDelay: '150ms' }}
                    ></div>
                    <div
                      className={`w-2 h-2 rounded-full ${isDark ? 'bg-blue-400' : 'bg-blue-600'} animate-bounce`}
                      style={{ animationDelay: '300ms' }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className={`fixed bottom-0 left-0 right-0 ${headerBg} backdrop-blur-lg border-t ${borderColor}`}>
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4">
            <div
              className={`flex-1 px-6 py-4 rounded-2xl border ${
                isDark
                  ? 'bg-slate-700 text-white placeholder-slate-400 border-blue-500/20'
                  : 'bg-white text-slate-800 placeholder-slate-400 border-blue-200'
              } focus-within:ring-2 focus-within:ring-blue-500 shadow-lg transition-all duration-300`}
            >
              <textarea
                rows="2"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask me anything..."
                className="w-full bg-transparent outline-none resize-none"
              />
              <div className="flex items-center justify-between text-xs mt-2 text-blue-200">
                <span>{config?.agentRuntimeArn ? 'Agent runtime connected' : 'Demo mode enabled'}</span>
                <span>Session {sessionLabel}</span>
              </div>
            </div>
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className={`px-6 py-4 rounded-2xl h-full ${
                input.trim()
                  ? isDark
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500'
                    : 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-400 to-cyan-400'
                  : isDark
                    ? 'bg-slate-700'
                    : 'bg-gray-200'
              } text-white transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2`}
            >
              <Send className="w-5 h-5" />
              <span className="hidden md:inline">Send</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
