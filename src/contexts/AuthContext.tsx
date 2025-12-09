
import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, SUPABASE_ENABLED } from '@/services/supabaseClient';
import { loadSettings } from '@/services/settings';

// Types
type UserRole = 'student' | 'admin';

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  resetPassword: (email: string) => Promise<void>;
  updatePassword: (password: string) => Promise<void>;
}

// Create context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user data
const MOCK_USERS = [
  {
    id: "1",
    name: "Admin User",
    email: "admin@careersync.com",
    password: "admin123",
    role: "admin" as UserRole
  },
  {
    id: "2",
    name: "Student User",
    email: "student@careersync.com",
    password: "student123",
    role: "student" as UserRole
  }
];

const REGISTERED_USERS_KEY = 'careersync_users';

function loadRegisteredUsers(): Array<MOCKUser> {
  try {
    const raw = localStorage.getItem(REGISTERED_USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

type MOCKUser = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
};

// Auth Provider Component
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Check for existing auth on component mount
  useEffect(() => {
    const storedUser = localStorage.getItem('careersync_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // Login function
  const login = async (email: string, password: string) => {
    setLoading(true);
    if (SUPABASE_ENABLED) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setLoading(false);
        throw new Error(error.message);
      }
      const meta = data.user?.user_metadata ?? {};
      const safeUser = {
        id: data.user?.id ?? '',
        name: meta.name ?? data.user?.email ?? '',
        email: data.user?.email ?? '',
        role: (meta.role ?? 'student') as UserRole,
      };
      localStorage.setItem('careersync_user', JSON.stringify(safeUser));
      setUser(safeUser);
      setLoading(false);
      return;
    }
    // Local mock + persisted registrations
    await new Promise(resolve => setTimeout(resolve, 600));
    const registered = loadRegisteredUsers();
    const foundUser = [...MOCK_USERS, ...registered].find(u => u.email === email && u.password === password);
    if (!foundUser) {
      setLoading(false);
      throw new Error('Invalid credentials');
    }
    const safeUser = { id: foundUser.id, name: foundUser.name, email: foundUser.email, role: foundUser.role };
    localStorage.setItem('careersync_user', JSON.stringify(safeUser));
    setUser(safeUser);
    setLoading(false);
  };

  // Registration function
  const register = async (name: string, email: string, password: string) => {
    setLoading(true);
    const settings = loadSettings();
    if (!settings.enableRegistration) {
      setLoading(false);
      throw new Error('Registration is currently disabled by the administrator');
    }
    const role: UserRole = 'student';
    if (SUPABASE_ENABLED) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { role, name } },
      });
      if (error) {
        setLoading(false);
        throw new Error(error.message);
      }
      // If email verification is required, Supabase may not create a session immediately
      if (settings.requireEmailVerification && !data.session) {
        setLoading(false);
        throw new Error('Please check your email to verify your account.');
      }
      const meta = data.user?.user_metadata ?? { name, role };
      const safeUser = {
        id: data.user?.id ?? '',
        name: meta.name ?? name,
        email: data.user?.email ?? email,
        role: (meta.role ?? role) as UserRole,
      };
      // Persist a local registry entry for admin visibility
      try {
        const raw = localStorage.getItem(REGISTERED_USERS_KEY);
        const arr = raw ? JSON.parse(raw) : [];
        const newEntry = { id: safeUser.id || Math.random().toString(36).slice(2), name, email, password: 'supabase', role };
        localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify([...(Array.isArray(arr) ? arr : []), newEntry]));
      } catch (_) { }
      localStorage.setItem('careersync_user', JSON.stringify(safeUser));
      setUser(safeUser);
      setLoading(false);
      return;
    }
    // Local registration persistence
    await new Promise(resolve => setTimeout(resolve, 600));
    const registered = loadRegisteredUsers();
    if ([...MOCK_USERS, ...registered].some(u => u.email === email)) {
      setLoading(false);
      throw new Error('User already exists');
    }
    const newUser: MOCKUser = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      password,
      role,
    };
    localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify([...registered, newUser]));
    const safeUser = { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role };
    localStorage.setItem('careersync_user', JSON.stringify(safeUser));
    setUser(safeUser);
    setLoading(false);
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('careersync_user');
    if (SUPABASE_ENABLED) {
      supabase.auth.signOut().catch(() => { });
    }
    setUser(null);
  };

  // Password reset function
  const resetPassword = async (email: string) => {
    setLoading(true);
    if (SUPABASE_ENABLED) {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + '/update-password',
      });
      if (error) {
        setLoading(false);
        throw new Error(error.message);
      }
      setLoading(false);
      return;
    }
    // Mock reset
    await new Promise(resolve => setTimeout(resolve, 600));
    setLoading(false);
  };

  // Update password function
  const updatePassword = async (password: string) => {
    setLoading(true);
    if (SUPABASE_ENABLED) {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) {
        setLoading(false);
        throw new Error(error.message);
      }
      setLoading(false);
      return;
    }
    // Mock update
    await new Promise(resolve => setTimeout(resolve, 600));
    setLoading(false);
  };

  const contextValue: AuthContextType = {
    user,
    loading,
    login,
    register,
    register,
    logout,
    resetPassword,
    updatePassword
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for using auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
