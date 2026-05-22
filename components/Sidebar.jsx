'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import {
  SquarePlus, Command, Globe, MessageCircle, PanelLeft, Search, Trash2,
} from 'lucide-react';
import Logo from './Logo';
import { useChatContext } from './ChatProvider';

export default function Sidebar() {
  const router = useRouter();
  const params = useParams();
  const activeChatId = params?.id;

  const {
    chats,
    email,
    searchQuery,
    setSearchQuery,
    createChat,
    deleteChat,
    logout,
  } = useChatContext();

  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('sidebarCollapsed') === 'true';
  });

  function toggleSidebar() {
    setCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem('sidebarCollapsed', String(next));
      return next;
    });
  }

  async function handleNewChat() {
    try {
      const chatId = await createChat();
      router.push(`/chat/${chatId}`);
    } catch (err) {
      console.error('Failed to create chat:', err);
    }
  }

  async function handleDelete(e, chatId) {
    e.preventDefault();
    e.stopPropagation();
    if (!confirm('Delete this chat? This cannot be undone.')) return;
    await deleteChat(chatId);
    if (activeChatId === chatId) router.replace('/chat');
  }

  const filteredChats = chats.filter((c) => {
    if (!searchQuery) return true;
    return (c.title || '').toLowerCase().includes(searchQuery.toLowerCase());
  });

  if (collapsed) {
    return (
      <aside className="w-16 h-screen bg-bg-page border-r border-[var(--color-border-subtle)] flex flex-col items-center py-4 gap-4">
        <button onClick={toggleSidebar} aria-label="Expand sidebar" className="p-1">
          <Logo size={26} />
        </button>
        <IconButton label="New chat" onClick={handleNewChat}>
          <SquarePlus size={20} />
        </IconButton>
        <IconButton label="Quick Actions"><Command size={20} /></IconButton>
        <IconButton label="Spaces"><Globe size={20} /></IconButton>
        <IconButton label="Chat history" onClick={toggleSidebar}>
          <MessageCircle size={20} />
        </IconButton>
        <div className="flex-1" />
        <button
          onClick={logout}
          aria-label="Log out"
          className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500"
        />
      </aside>
    );
  }

  return (
    <aside className="w-64 h-screen bg-bg-page border-r border-[var(--color-border-subtle)] flex flex-col">
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <Logo size={26} />
        <button
          onClick={toggleSidebar}
          aria-label="Collapse sidebar"
          className="p-1 text-gray-400 hover:text-white"
        >
          <PanelLeft size={20} />
        </button>
      </div>

      <nav className="px-2 mt-2 space-y-1">
        <NavButton icon={<SquarePlus size={18} />} onClick={handleNewChat}>
          New chat
        </NavButton>
        <NavButton icon={<Command size={18} />}>Quick Actions</NavButton>
        <NavButton icon={<Globe size={18} />}>Spaces</NavButton>
        <NavButton icon={<MessageCircle size={18} />}>Chat History</NavButton>
      </nav>

      <div className="px-3 py-2">
        <div className="flex items-center gap-2 bg-[var(--color-bg-input)] rounded-md px-3 py-1.5 border border-[var(--color-border-subtle)]">
          <Search size={14} className="text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search chats..."
            className="bg-transparent text-xs flex-1 focus:outline-none placeholder:text-gray-500"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-2 pb-2 space-y-0.5">
        {filteredChats.length === 0 ? (
          <p className="text-xs text-gray-500 px-3 py-2">
            {searchQuery ? 'No chats match' : 'No chats yet'}
          </p>
        ) : (
          filteredChats.map((chat) => (
            <Link
              key={chat._id}
              href={`/chat/${chat._id}`}
              className={`group flex items-center gap-2 text-sm rounded-md px-3 py-2 ${
                activeChatId === chat._id
                  ? 'bg-[var(--color-bg-input)] text-white'
                  : 'text-gray-300 hover:bg-bg-elevated/60'
              }`}
            >
              <span className="flex-1 truncate">{chat.title || 'New Chat'}</span>
              <button
                onClick={(e) => handleDelete(e, chat._id)}
                className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 p-0.5"
                aria-label="Delete chat"
                title="Delete chat"
              >
                <Trash2 size={14} />
              </button>
            </Link>
          ))
        )}
      </div>

      <button
        onClick={logout}
        className="flex items-center gap-3 px-4 py-3 border-t border-[var(--color-border-subtle)] hover:bg-bg-elevated/50 text-left"
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex-shrink-0" />
        <div className="min-w-0">
          <p className="text-sm font-medium truncate">
            {email ? email.split('@')[0] : 'You'}
          </p>
          <p className="text-xs text-gray-400 truncate">{email || 'Log out'}</p>
        </div>
      </button>
    </aside>
  );
}

function IconButton({ children, label, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className="p-2 rounded-md text-gray-300 hover:bg-bg-elevated/60 hover:text-white"
    >
      {children}
    </button>
  );
}

function NavButton({ children, icon, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm text-gray-200 hover:bg-bg-elevated/60"
    >
      {icon}
      {children}
    </button>
  );
}
