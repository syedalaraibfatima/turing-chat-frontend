'use client';

export default function MessageBubble({ role, content }) {
  const isUser = role === 'user';

  return (
    <div className={`w-full flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={
          isUser
            ? 'max-w-[70%] bg-[var(--color-bg-input)] text-white rounded-2xl px-4 py-2.5 whitespace-pre-wrap'
            : 'max-w-[80%] text-gray-100 whitespace-pre-wrap leading-relaxed'
        }
      >
        {content}
      </div>
    </div>
  );
}
