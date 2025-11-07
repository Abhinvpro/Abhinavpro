"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  getStoredUser,
  login as loginRequest,
  logout as logoutRequest,
  signup as signupRequest,
  updateProfile as updateProfileRequest,
} from "@/lib/auth";
import type {
  AuthUser,
  LoginPayload,
  SignupPayload,
} from "@/lib/types";

interface AuthContextValue {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (payload: LoginPayload) => Promise<AuthUser>;
  signup: (payload: SignupPayload) => Promise<AuthUser>;
  logout: () => Promise<void>;
  updateProfile: (name: string) => Promise<AuthUser>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const stored = getStoredUser();
    setUser(stored);
    setIsHydrated(true);
  }, []);

  const login = useCallback(async (payload: LoginPayload) => {
    const result = await loginRequest(payload);
    setUser(result);
    return result;
  }, []);

  const signup = useCallback(async (payload: SignupPayload) => {
    const result = await signupRequest(payload);
    setUser(result);
    return result;
  }, []);

  const logout = useCallback(async () => {
    await logoutRequest();
    setUser(null);
  }, []);

  const updateProfile = useCallback(async (name: string) => {
    const result = await updateProfileRequest(name);
    setUser(result);
    return result;
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading: !isHydrated,
      isAuthenticated: Boolean(user),
      login,
      signup,
      logout,
      updateProfile,
    }),
    [user, isHydrated, login, signup, logout, updateProfile],
  );

  return (
    <AuthContext.Provider value={value}>
      {isHydrated ? (
        children
      ) : (
        <div className="flex min-h-screen items-center justify-center text-sm text-slate-400">
          Preparing workspace...
        </div>
      )}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
