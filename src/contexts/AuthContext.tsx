import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi, tokenManager, User } from '../services/api';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  updateProfileCompletion: (completed: boolean) => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored token and validate it
    const checkAuth = async () => {
      const token = tokenManager.getToken();
      if (token) {
        try {
          const response = await authApi.verifyToken();
          if (response.valid && response.user) {
            // Get full user data
            const fullUser = await authApi.getCurrentUser();
            setUser(fullUser);
          } else {
            // Token is invalid, remove it
            tokenManager.removeToken();
          }
        } catch (error) {
          // Token verification failed, remove it
          tokenManager.removeToken();
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const response = await authApi.login({ email, password });
      
      // Store token
      tokenManager.setToken(response.access_token);
      
      // Get user data
      const userData = await authApi.getCurrentUser();
      setUser(userData);
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const register = async (email: string, password: string, name: string) => {
    setLoading(true);
    try {
      const userData = await authApi.register({ 
        email, 
        password, 
        name, 
        role: 'student' 
      });
      
      // After registration, automatically log in
      const response = await authApi.login({ email, password });
      tokenManager.setToken(response.access_token);
      setUser(userData);
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    tokenManager.removeToken();
  };

  const updateProfileCompletion = (completed: boolean) => {
    if (user) {
      const updatedUser = { ...user, profile_complete: completed };
      setUser(updatedUser);
    }
  };

  const value: AuthContextType = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfileCompletion,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin'
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};