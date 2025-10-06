// hooks/useAuth.ts
'use client';

import { User } from '@/lib/types';
import { apiClient } from '@/services/api/client';
import { useEffect, useState } from 'react';

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    loading: true,
    error: null,
  });

  const login = async (email: string, password: string) => {
    setAuthState(prev => ({ ...prev, loading: true, error: null }));
    
    try {
      const response = await apiClient.login(email, password);
      
      if (response.success && response.data) {
        setAuthState({
          user: response.data.user,
          loading: false,
          error: null,
        });
        
        // Store token in localStorage or cookie
        localStorage.setItem('authToken', response.data.token);
        return { success: true };
      } else {
        throw new Error(response.message || 'Login failed');
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
      setAuthState({
        user: null,
        loading: false,
        error: errorMessage,
      });
      return { success: false, error: errorMessage };
    }
  };

  const logout = () => {
    setAuthState({
      user: null,
      loading: false,
      error: null,
    });
    localStorage.removeItem('authToken');
  };

  // Check if user is already authenticated
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    // In a real app, you would validate the token with your API
    if (token) {
      // Mock user data - in a real app, fetch from API
      setAuthState({
        user: { id: 1, name: 'John Doe', email: 'john@example.com' },
        loading: false,
        error: null,
      });
    } else {
      setAuthState(prev => ({ ...prev, loading: false }));
    }
  }, []);

  return {
    ...authState,
    login,
    logout,
  };
}