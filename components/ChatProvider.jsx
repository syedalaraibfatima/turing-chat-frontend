'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { useRouter } from 'next/navigation';
import { api } from '../lib/api';

const ChatContext = createContext(null);

export function useChatContext() {
  const ctx = useContext(ChatContext);
  if (!ctx) {
    throw new Error('useChatContext must be used inside <ChatProvider>');
  }
  return ctx;
}

export default function ChatProvider({ children }) {
  const router = useRouter();

  const [ready, setReady] = useState(false);
  const [email, setEmail] = useState('');
  const [chats, setChats] = useState([]);
  const [messagesByChat, setMessagesByChat] = useState({});
  const [waitingChats, setWaitingChats] = useState(() => new Set());
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.replace('/login');
      return;
    }

    setEmail(localStorage.getItem('email') || '');

    api
      .listChats()
      .then((list) => setChats(list))
      .catch((err) => {
        console.error('Failed to load chats:', err);
        if (String(err.message).includes('401')) {
          localStorage.removeItem('token');
          router.replace('/login');
        }
      })
      .finally(() => setReady(true));
  }, [router]);

  const loadMessages = useCallback(
    async (chatId) => {
      if (messagesByChat[chatId] !== undefined) return;
      try {
        const msgs = await api.listMessages(chatId);
        setMessagesByChat((prev) => ({ ...prev, [chatId]: msgs }));
      } catch (err) {
        console.error('Failed to load messages:', err);
        setMessagesByChat((prev) => ({ ...prev, [chatId]: [] }));
      }
    },
    [messagesByChat]
  );

  const createChat = useCallback(async () => {
    const chat = await api.createChat();
    setChats((prev) => [chat, ...prev]);
    setMessagesByChat((prev) => ({ ...prev, [chat._id]: [] }));
    return chat._id;
  }, []);

  const deleteChat = useCallback(async (chatId) => {
    const previousChats = chats;
    setChats((prev) => prev.filter((c) => c._id !== chatId));
    setMessagesByChat((prev) => {
      const next = { ...prev };
      delete next[chatId];
      return next;
    });
    try {
      await api.deleteChat(chatId);
    } catch (err) {
      console.error('Delete failed, rolling back:', err);
      setChats(previousChats);
    }
  }, [chats]);

  const sendMessage = useCallback(async (chatId, text) => {
    const tmpId = `tmp-${Date.now()}`;
    const tmpMsg = { _id: tmpId, role: 'user', content: text };

    setMessagesByChat((prev) => ({
      ...prev,
      [chatId]: [...(prev[chatId] || []), tmpMsg],
    }));

    setWaitingChats((prev) => {
      const next = new Set(prev);
      next.add(chatId);
      return next;
    });

    try {
      const { userMessage, assistantMessage } = await api.sendMessage(chatId, text);

      setMessagesByChat((prev) => ({
        ...prev,
        [chatId]: [
          ...(prev[chatId] || []).filter((m) => m._id !== tmpId),
          userMessage,
          assistantMessage,
        ],
      }));

      api.listChats().then(setChats).catch(() => {});
    } catch (err) {
      console.error('Send failed:', err);
      setMessagesByChat((prev) => ({
        ...prev,
        [chatId]: [
          ...(prev[chatId] || []).filter((m) => m._id !== tmpId),
          { _id: tmpId.replace('tmp', 'real'), role: 'user', content: text },
          {
            _id: `err-${Date.now()}`,
            role: 'assistant',
            content: '⚠️ Failed to get a reply. Please try again.',
          },
        ],
      }));
    } finally {
      setWaitingChats((prev) => {
        const next = new Set(prev);
        next.delete(chatId);
        return next;
      });
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('email');
    router.replace('/login');
  }, [router]);

  const isWaiting = useCallback(
    (chatId) => waitingChats.has(chatId),
    [waitingChats]
  );

  const value = {
    ready,
    email,
    chats,
    messagesByChat,
    isWaiting,
    searchQuery,
    setSearchQuery,
    loadMessages,
    createChat,
    deleteChat,
    sendMessage,
    logout,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}
