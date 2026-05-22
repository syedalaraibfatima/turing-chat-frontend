'use client';

export default function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-1 py-2 text-gray-400 text-sm">
      <span>Assistant is typing</span>
      <span className="typing-dot w-1.5 h-1.5 bg-gray-400 rounded-full inline-block" />
      <span className="typing-dot w-1.5 h-1.5 bg-gray-400 rounded-full inline-block" />
      <span className="typing-dot w-1.5 h-1.5 bg-gray-400 rounded-full inline-block" />
    </div>
  );
}
