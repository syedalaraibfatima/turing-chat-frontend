'use client';

import { useEffect, useRef, useState } from 'react';
import { useParams } from 'next/navigation';
import { Moon } from 'lucide-react';
import { useChatContext } from '../../../components/ChatProvider';
import ChatInput from '../../../components/ChatInput';
import MessageBubble from '../../../components/MessageBubble';
import TypingIndicator from '../../../components/TypingIndicator';
import Logo from '../../../components/Logo';

export default function ChatDetailPage() {
  const params = useParams();
  const chatId = params.id;

  const {
    chats,
    messagesByChat,
    isWaiting,
    loadMessages,
    sendMessage,
  } = useChatContext();

  const [activeTab, setActiveTab] = useState('Output');
  const scrollRef = useRef(null);

  const messages = messagesByChat[chatId] || [];
  const waiting = isWaiting(chatId);
  const currentChat = chats.find((c) => c._id === chatId);

  useEffect(() => {
    loadMessages(chatId);
  }, [chatId, loadMessages]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages.length, waiting]);

  function handleSend(text) {
    sendMessage(chatId, text);
  }

  return (
    <>
      <div className="absolute top-4 right-6 z-10">
        <button className="text-gray-300 hover:text-white" aria-label="Toggle theme">
          <Moon size={20} />
        </button>
      </div>

      <div className="px-8 pt-8 pb-2 max-w-3xl mx-auto w-full">
        {currentChat?.title && currentChat.title !== 'New Chat' && (
          <h2 className="text-lg font-semibold mb-3">{currentChat.title}</h2>
        )}

        {messages.length > 0 && (
          <div className="inline-flex bg-bg-input rounded-full p-1 border border-[var(--color-border-subtle)]">
            {['Output', 'Steps', 'Questions'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1 text-xs rounded-full transition ${
                  activeTab === tab
                    ? 'bg-bg-elevated text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        )}
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-8 pb-6">
        <div className="max-w-3xl mx-auto w-full space-y-4">
          {messages.length === 0 && !waiting ? (
            <div className="flex items-center justify-center py-20">
              <Logo size={100} />
            </div>
          ) : (
            messages.map((msg) => (
              <MessageBubble key={msg._id} role={msg.role} content={msg.content} />
            ))
          )}
          {waiting && <TypingIndicator />}
        </div>
      </div>

      <div className="pb-6">
        <ChatInput onSend={handleSend} disabled={waiting} />
      </div>
    </>
  );
}
