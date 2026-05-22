'use client';

import { useState } from 'react';
import { Plus, SendHorizonal } from 'lucide-react';

export default function ChatInput({ onSend, disabled }) {
  const [text, setText] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || disabled) return;
    setText('');
    await onSend(trimmed);
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto px-4">
      <div className="flex items-center gap-2 bg-[var(--color-bg-input)] border border-[var(--color-border-subtle)] rounded-full px-4 py-3">
        <button
          type="button"
          className="text-gray-400 hover:text-white"
          aria-label="Add attachment"
        >
          <Plus size={20} />
        </button>

        <input
          type="text"
          placeholder="Ask something..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={disabled}
          className="flex-1 bg-transparent placeholder:text-gray-500 focus:outline-none disabled:opacity-50"
        />

        <button
          type="submit"
          disabled={disabled || !text.trim()}
          className="text-gray-400 hover:text-white disabled:opacity-40"
          aria-label="Send"
        >
          <SendHorizonal size={20} />
        </button>
      </div>
    </form>
  );
}
