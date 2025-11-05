'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, SAMPLE_CUSTOMERS, SAMPLE_AGENTS } from '@/types';
import { getCurrentUser, setCurrentUser as saveCurrentUser, initializeSampleData } from '@/lib/storage';

interface AuthContextType {
  user: User | null;
  login: (phone: string, role: 'customer') => boolean;
  loginAgent: (username: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    initializeSampleData();
    
    const currentUser = getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setIsInitialized(true);
  }, []);

  const login = (phone: string, role: 'customer'): boolean => {
    const customer = SAMPLE_CUSTOMERS.find(c => c.phone === phone);
    if (customer) {
      setUser(customer);
      saveCurrentUser(customer);
      return true;
    }
    return false;
  };

  const loginAgent = (username: string): boolean => {
    const agent = SAMPLE_AGENTS.find(a => a.username === username);
    if (agent) {
      setUser(agent);
      saveCurrentUser(agent);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    saveCurrentUser(null);
  };

  if (!isInitialized) {
    return null; 
  }

  return (
    <AuthContext.Provider value={{
      user,
      login,
      loginAgent,
      logout,
      isAuthenticated: !!user,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

