'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { X, Send } from 'lucide-react';

export const WhatsAppChatWidget: React.FC = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [hasBeenOpened, setHasBeenOpened] = useState(false);
  const [message, setMessage] = useState('');
  const [currentTime, setCurrentTime] = useState('9:46 AM');

  useEffect(() => {
    try {
      const now = new Date();
      const formatted = now.toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      });
      setCurrentTime(formatted);
    } catch {
      setCurrentTime('9:46 AM');
    }
  }, []);

  // Hide completely on admin routes
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const handleToggle = () => {
    if (!isOpen) {
      setHasBeenOpened(true);
    }
    setIsOpen((prev) => !prev);
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const defaultText = 'Hi Vaylora, I need help with an order.';
    const textToSend = message.trim() || defaultText;
    const url = `https://wa.me/8801674990304?text=${encodeURIComponent(textToSend)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setMessage('');
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end select-none font-sans">
      {/* Expandable Chat Popup Card */}
      {isOpen && (
        <div
          className="mb-3 w-[340px] sm:w-[360px] rounded-2xl shadow-2xl overflow-hidden bg-white border border-line animate-fadeIn flex flex-col"
          style={{
            boxShadow: '0 12px 36px -6px rgba(0, 0, 0, 0.22), 0 4px 12px -2px rgba(0, 0, 0, 0.12)',
          }}
        >
          {/* 1. Teal Header (#0a7e64) */}
          <div className="bg-[#0a7e64] text-white p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {/* Circular Support Avatar with Green Online Indicator */}
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-paper border border-white/30 flex items-center justify-center text-ink-900 font-bold font-mono text-sm shadow-xs">
                  <span className="text-gold-600">V</span>
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#25d366] border-2 border-[#0a7e64] rounded-full" />
              </div>

              <div>
                <h4 className="text-sm font-semibold tracking-wide text-white leading-tight">
                  Vaylora
                </h4>
                <p className="text-[11px] text-white/80 flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 bg-[#25d366] rounded-full animate-pulse" />
                  Online
                </p>
              </div>
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors focus:outline-none"
              aria-label="Close WhatsApp chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 2. Chat Body (#efeae2 with subtle dot doodle pattern) */}
          <div
            className="p-4 space-y-3 min-h-[180px] bg-[#efeae2] text-left flex flex-col justify-between"
            style={{
              backgroundColor: '#efeae2',
              backgroundImage: 'radial-gradient(#d3cabd 1px, transparent 1px)',
              backgroundSize: '16px 16px',
            }}
          >
            {/* Timestamp Badge */}
            <div className="text-center my-1">
              <span className="text-[10px] font-mono text-ink-600 bg-white/80 backdrop-blur-xs px-2.5 py-0.5 rounded-full shadow-xs">
                {currentTime}
              </span>
            </div>

            {/* Incoming Message Bubble with speech-bubble tail */}
            <div className="relative max-w-[85%] bg-white rounded-lg rounded-tl-none p-3.5 shadow-xs text-xs text-ink-900 space-y-1">
              <div className="absolute -left-2 top-0 w-0 h-0 border-t-[8px] border-t-white border-l-[8px] border-l-transparent" />
              <p className="font-semibold text-ink-900 text-xs">Hi there 👋</p>
              <p className="text-ink-700 text-xs leading-relaxed">
                How can I help you?
              </p>
              <div className="text-right text-[10px] text-ink-400 font-mono pt-1">
                {currentTime}
              </div>
            </div>
          </div>

          {/* 3. Bottom Input Bar */}
          <form
            onSubmit={handleSendMessage}
            className="p-3 bg-white border-t border-line/60 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Enter Your Message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-1 bg-[#f0f2f5] rounded-full px-4 py-2.5 text-xs text-ink-900 placeholder:text-ink-400 focus:outline-none focus:ring-1 focus:ring-[#0a7e64] border border-transparent focus:bg-white transition-all"
            />
            <button
              type="submit"
              className="w-9 h-9 rounded-full bg-[#25d366] hover:bg-[#20ba5a] text-white flex items-center justify-center shrink-0 shadow-xs transition-colors focus:outline-none active:scale-95"
              aria-label="Send message to WhatsApp"
            >
              <Send className="w-4 h-4 ml-0.5" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Green WhatsApp Trigger Button (#25d366) */}
      <button
        type="button"
        onClick={handleToggle}
        className="relative w-14 h-14 rounded-full bg-[#25d366] hover:bg-[#20ba5a] text-white shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none"
        aria-label="Open WhatsApp Support Chat"
      >
        {/* Subtle unread notification dot (#ef4444) before opened */}
        {!hasBeenOpened && (
          <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-[#ef4444] border-2 border-white rounded-full animate-pulse shadow-sm" />
        )}

        {/* WhatsApp Icon SVG */}
        <svg
          className="w-7 h-7 fill-current"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </button>
    </div>
  );
};
