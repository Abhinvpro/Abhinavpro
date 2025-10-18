"use client";
import { createContext, useContext, useEffect, useState } from 'react';
import { auth } from '../lib/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const u = auth.getCurrentUser();
    setUser(u);
    setLoading(false);
  }, []);

  const login = async ({ email, password }) => {
    const u = await auth.login(email, password);
    setUser(u);
    return u;
  };

  const signup = async ({ email, name, password }) => {
    const u = await auth.signup(email, name, password);
    return u;
  };

  const logout = async () => {
    await auth.logout();
    setUser(null);
    window.location.href = '/';
  };

  const requireAuth = () => {
    if (!auth.getCurrentUser()) {
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, requireAuth, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
