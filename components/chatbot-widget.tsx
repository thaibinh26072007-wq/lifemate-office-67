'use client';

import { useState } from 'react';
import { MessageCircle, X, Minus } from 'lucide-react';

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setIsMinimized(false);
    }
  };

  const closeChat = () => {
    setIsOpen(false);
    setIsMinimized(false);
  };

  const minimizeChat = () => {
    setIsMinimized(!isMinimized);
  };

  return (
    <>
      {/* Chatbot Icon Button */}
      {!isOpen && (
        <button
          onClick={toggleChat}
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 flex items-center justify-center z-40"
          aria-label="Mở chat"
          title="Mở chat với chúng tôi"
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${
            isMinimized ? 'h-auto' : 'h-96'
          } w-96 max-w-[calc(100vw-24px)] bg-white rounded-lg shadow-2xl border border-border overflow-hidden flex flex-col`}
        >
          {/* Header */}
          <div className="bg-primary text-primary-foreground p-4 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5" />
              <span className="font-semibold">Hỗ Trợ Khách Hàng</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={minimizeChat}
                className="p-1 hover:bg-primary/80 rounded transition-colors"
                aria-label="Thu nhỏ chat"
                title="Thu nhỏ"
              >
                <Minus className="h-5 w-5" />
              </button>
              <button
                onClick={closeChat}
                className="p-1 hover:bg-primary/80 rounded transition-colors"
                aria-label="Đóng chat"
                title="Đóng"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Chat Content */}
          {!isMinimized && (
            <div className="flex-1 overflow-hidden">
              <iframe
                src="https://cdn.botpress.cloud/webchat/v3.6/shareable.html?configUrl=https://files.bpcontent.cloud/2026/01/28/15/20260128152413-E6OFWJSV.json"
                title="Chatbot"
                className="w-full h-full border-0"
                allow="microphone; camera"
              />
            </div>
          )}
        </div>
      )}
    </>
  );
}
