'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    router.replace(token ? '/chat' : '/login');
  }, [router]);

  return <div className="min-h-screen bg-bg-page" />;
}
