'use client';

import { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { useMe } from '@/hooks/useMe';

export function AppShell({ children }: { children: ReactNode }) {
  useMe(); // rehydrates user state from /auth/me on every protected page mount
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}
