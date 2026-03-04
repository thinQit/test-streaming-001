'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '@/lib/api';
import type { User } from '@/types';

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem('dailyobjects_user');
    if (stored) {
      setUser(JSON.parse(stored) as User);
    }
  }, []);

  const login = async (email: string, password: string) => {
    const response = await api.post<{ user: User; token: string }>(
      '/api/auth/login',
      { email, password }
    );
    window.localStorage.setItem('dailyobjects_token', response.token);
    window.localStorage.setItem('dailyobjects_user', JSON.stringify(response.user));
    setUser(response.user);
  };

  const register = async (name: string, email: string, password: string) => {
    const response = await api.post<{ user: User; token: string }>(
      '/api/auth/register',
      { name, email, password }
    );
    window.localStorage.setItem('dailyobjects_token', response.token);
    window.localStorage.setItem('dailyobjects_user', JSON.stringify(response.user));
    setUser(response.user);
  };

  const logout = () => {
    window.localStorage.removeItem('dailyobjects_token');
    window.localStorage.removeItem('dailyobjects_user');
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), login, register, logout }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

export default AuthProvider;
