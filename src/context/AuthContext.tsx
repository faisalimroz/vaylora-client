'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { getMe, logoutApi, googleLogin, adminLoginApi } from '@/lib/api';

export interface User {
  _id?: string;
  id?: string;
  name: string;
  phone?: string;
  email?: string;
  role: 'customer' | 'admin';
  avatar?: string;
  savedAddresses?: any[];
  createdAt?: string;
  provider?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthModalOpen: boolean;
  openAuthModal: (redirectAfterLogin?: string) => void;
  closeAuthModal: () => void;
  signInWithGoogle: (credential: string) => Promise<any>;
  loginAsAdmin: (email: string, password: string) => Promise<any>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  pendingRedirect: string | null;
}

const sanitizeUser = (rawUser: any): User => {
  let cleanName = typeof rawUser?.name === 'string' ? rawUser.name.trim() : '';
  if (
    !cleanName ||
    cleanName.toLowerCase() === 'google' ||
    cleanName === 'Google Customer' ||
    cleanName === 'Google User' ||
    cleanName === 'Google Member'
  ) {
    cleanName = rawUser?.email ? rawUser.email.split('@')[0] : 'Account';
  }
  return {
    ...rawUser,
    _id: rawUser?._id || rawUser?.id,
    id: rawUser?.id || rawUser?._id,
    name: cleanName,
    email: rawUser?.email || '',
    role: rawUser?.role || 'customer',
  };
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [pendingRedirect, setPendingRedirect] = useState<string | null>(null);

  const refreshUser = async () => {
    try {
      const data = await getMe();
      if (data?.success && data?.user) {
        const cleanUser = sanitizeUser(data.user);
        setUser(cleanUser);
        if (typeof window !== 'undefined') {
          localStorage.setItem('vaylora_user', JSON.stringify(cleanUser));
        }
      } else {
        setUser(null);
        if (typeof window !== 'undefined') {
          localStorage.removeItem('vaylora_user');
          localStorage.removeItem('vaylora_token');
        }
      }
    } catch (_) {
      // If network fails, attempt to read cached user from localStorage
      if (typeof window !== 'undefined') {
        const cached = localStorage.getItem('vaylora_user');
        if (cached) {
          try {
            setUser(JSON.parse(cached));
          } catch {
            setUser(null);
          }
        } else {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Initial check from localStorage for fast render
    if (typeof window !== 'undefined') {
      const cached = localStorage.getItem('vaylora_user');
      if (cached) {
        try {
          setUser(JSON.parse(cached));
        } catch {}
      }
    }
    refreshUser();
  }, []);

  const openAuthModal = (redirectPath?: string) => {
    if (redirectPath) setPendingRedirect(redirectPath);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const signInWithGoogle = async (credential: string) => {
    const data = await googleLogin(credential);
    if (data?.success && data?.user) {
      const cleanUser = sanitizeUser(data.user);
      setUser(cleanUser);
      if (typeof window !== 'undefined') {
        localStorage.setItem('vaylora_user', JSON.stringify(cleanUser));
        if (data.token) {
          localStorage.setItem('vaylora_token', data.token);
        }
      }
      closeAuthModal();
      return data;
    }
    throw new Error(data?.message || 'Google authentication failed');
  };

  const loginAsAdmin = async (email: string, password: string) => {
    const data = await adminLoginApi(email, password);
    if (data?.success && data?.user) {
      const cleanUser = sanitizeUser(data.user);
      setUser(cleanUser);
      if (typeof window !== 'undefined') {
        localStorage.setItem('vaylora_user', JSON.stringify(cleanUser));
        if (data.token) {
          localStorage.setItem('vaylora_token', data.token);
        }
      }
      return data;
    }
    throw new Error(data?.message || 'Admin authentication failed');
  };

  const logout = async () => {
    try {
      await logoutApi();
    } finally {
      setUser(null);
      if (typeof window !== 'undefined') {
        localStorage.removeItem('vaylora_user');
        localStorage.removeItem('vaylora_token');
        localStorage.removeItem('vantero_token');
      }
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthModalOpen,
        openAuthModal,
        closeAuthModal,
        signInWithGoogle,
        loginAsAdmin,
        logout,
        refreshUser,
        pendingRedirect,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
