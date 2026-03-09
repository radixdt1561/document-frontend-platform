'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import type { User, AuthState } from '@/types';

interface AuthContextValue extends AuthState {
  setUser: (user: User | null) => void;
  clearAuth: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children, initialUser }: { children: ReactNode; initialUser?: User | null }) {
  const [user, setUserState] = useState<User | null>(initialUser ?? null);

  const setUser = useCallback((u: User | null) => setUserState(u), []);
  const clearAuth = useCallback(() => setUserState(null), []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, setUser, clearAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
