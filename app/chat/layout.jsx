'use client';

import ChatProvider, { useChatContext } from '../../components/ChatProvider';
import Sidebar from '../../components/Sidebar';

export default function ChatLayout({ children }) {
  return (
    <ChatProvider>
      <ChatLayoutShell>{children}</ChatLayoutShell>
    </ChatProvider>
  );
}

function ChatLayoutShell({ children }) {
  const { ready } = useChatContext();
  if (!ready) return null;

  return (
    <div className="h-screen flex bg-bg-page">
      <Sidebar />
      <main className="flex-1 flex flex-col relative">{children}</main>
    </div>
  );
}
