import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Account } from '../types/index.js';
import { apiRequest } from '../services/api.js';

interface AuthContextType {
  user: User | null;
  accounts: Account[];
  isAuthenticated: boolean;
  isLoading: boolean;
  token: string | null;
  loginWithCredentials: (identifier: string, password: string) => Promise<{ requireMfa: boolean; userId?: string; maskedPhone?: string }>;
  submitMfa: (userId: string, otp: string) => Promise<void>;
  registerUser: (data: any) => Promise<void>;
  logout: (reason?: string) => void;
  refreshUserData: () => Promise<void>;
  lockSession: () => void;
  isSessionLocked: boolean;
  unlockSessionWithPin: (pin: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('aura_auth_token'));
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('aura_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSessionLocked, setIsSessionLocked] = useState<boolean>(false);

  // Inactivity timeout handler (5 minutes)
  useEffect(() => {
    if (!token) return;

    let timeoutTimer: ReturnType<typeof setTimeout>;
    const resetTimer = () => {
      clearTimeout(timeoutTimer);
      // Auto-lock session after 5 minutes of inactivity for financial security
      timeoutTimer = setTimeout(() => {
        setIsSessionLocked(true);
      }, 5 * 60 * 1000);
    };

    const events = ['mousedown', 'mousemove', 'keydown', 'touchstart', 'scroll'];
    events.forEach(evt => window.addEventListener(evt, resetTimer));
    resetTimer();

    return () => {
      clearTimeout(timeoutTimer);
      events.forEach(evt => window.removeEventListener(evt, resetTimer));
    };
  }, [token]);

  useEffect(() => {
    if (token) {
      refreshUserData();
    }
  }, [token]);

  const refreshUserData = async () => {
    if (!token) return;
    try {
      const meRes = await apiRequest('/auth/me');
      if (meRes.success) {
        const u = {
          id: meRes.data.user.id,
          phone: meRes.data.user.phone_number,
          email: meRes.data.user.email,
          fullName: meRes.data.profile.full_name,
          techComfort: meRes.data.profile.tech_comfort,
          preferredUiMode: meRes.data.profile.preferred_ui_mode,
          accessibilityPreferences: meRes.data.profile.accessibility_preferences
        };
        setUser(u);
        setAccounts(meRes.data.accounts || []);
        localStorage.setItem('aura_user', JSON.stringify(u));
      }
    } catch (err: any) {
      if (err.message === 'TOKEN_INVALID_OR_EXPIRED') {
        logout();
      }
    }
  };

  const loginWithCredentials = async (identifier: string, password: string) => {
    setIsLoading(true);
    try {
      const res = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ identifier, password })
      });

      if (res.data.requireMfa) {
        return {
          requireMfa: true,
          userId: res.data.userId,
          maskedPhone: res.data.maskedPhone
        };
      }

      setToken(res.data.token);
      setUser(res.data.user);
      localStorage.setItem('aura_auth_token', res.data.token);
      localStorage.setItem('aura_user', JSON.stringify(res.data.user));
      setIsSessionLocked(false);
      return { requireMfa: false };
    } finally {
      setIsLoading(false);
    }
  };

  const submitMfa = async (userId: string, otp: string) => {
    setIsLoading(true);
    try {
      const res = await apiRequest('/auth/verify-mfa', {
        method: 'POST',
        body: JSON.stringify({ userId, otp })
      });

      setToken(res.data.token);
      setUser(res.data.user);
      localStorage.setItem('aura_auth_token', res.data.token);
      localStorage.setItem('aura_user', JSON.stringify(res.data.user));
      setIsSessionLocked(false);
    } finally {
      setIsLoading(false);
    }
  };

  const registerUser = async (formData: any) => {
    setIsLoading(true);
    try {
      const res = await apiRequest('/auth/register', {
        method: 'POST',
        body: JSON.stringify(formData)
      });

      setToken(res.data.token);
      setUser(res.data.user);
      localStorage.setItem('aura_auth_token', res.data.token);
      localStorage.setItem('aura_user', JSON.stringify(res.data.user));
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setAccounts([]);
    setIsSessionLocked(false);
    localStorage.removeItem('aura_auth_token');
    localStorage.removeItem('aura_user');
  };

  const lockSession = () => {
    setIsSessionLocked(true);
  };

  const unlockSessionWithPin = async (pin: string): Promise<boolean> => {
    try {
      await apiRequest('/auth/verify-pin', {
        method: 'POST',
        body: JSON.stringify({ pin })
      });
      setIsSessionLocked(false);
      return true;
    } catch {
      return false;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        accounts,
        isAuthenticated: !!token && !!user,
        isLoading,
        token,
        loginWithCredentials,
        submitMfa,
        registerUser,
        logout,
        refreshUserData,
        lockSession,
        isSessionLocked,
        unlockSessionWithPin
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};