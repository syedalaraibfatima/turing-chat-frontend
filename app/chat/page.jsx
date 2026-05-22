'use client';

import { useRouter } from 'next/navigation';
import { Moon } from 'lucide-react';
import { useChatContext } from '../../components/ChatProvider';
import ChatInput from '../../components/ChatInput';
import Logo from '../../components/Logo';

export default function ChatHomePage() {
  const router = useRouter();
  const { createChat, sendMessage } = useChatContext();

  async function handleFirstMessage(text) {
    try {
      const chatId = await createChat();
      sendMessage(chatId, text);
      router.push(`/chat/${chatId}`);
    } catch (err) {
      console.error('Failed to start chat:', err);
      alert('Failed to start chat: ' + err.message);
    }
  }

  return (
    <>
      <div className="absolute top-4 right-6">
        <button className="text-gray-300 hover:text-white" aria-label="Toggle theme">
          <Moon size={20} />
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <Logo size={120} />
      </div>

      <div className="pb-10">
        <ChatInput onSend={handleFirstMessage} disabled={false} />
      </div>
    </>
  );
}
