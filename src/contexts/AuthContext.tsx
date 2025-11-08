import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthState, LoginCredentials, RegisterData } from '../types';
import { authService } from '../services/auth';

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<User>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
    loading: true,
  });

  // Migrate legacy localStorage to per-user keys
  const migrateLocalKeys = (user: any) => {
    try {
      const userKey = user?.id || user?.email;
      if (!userKey) return;
      const last = localStorage.getItem('lastPurchaseUser');
      if (!last || last !== String(userKey)) {
        // If we can't confirm ownership, do not migrate legacy globals
        return;
      }
      // enrolledCourses
      const legacyEnrolled = JSON.parse(localStorage.getItem('enrolledCourses') || '[]');
      if (Array.isArray(legacyEnrolled) && legacyEnrolled.length) {
        const perUserKey = `enrolledCourses_${userKey}`;
        const existing = JSON.parse(localStorage.getItem(perUserKey) || '[]');
        const merged = Array.from(new Set([...(Array.isArray(existing) ? existing : []), ...legacyEnrolled]));
        localStorage.setItem(perUserKey, JSON.stringify(merged));
        localStorage.removeItem('enrolledCourses');
      }
      // purchasedCourses
      const legacyPurchased = JSON.parse(localStorage.getItem('purchasedCourses') || '[]');
      if (Array.isArray(legacyPurchased) && legacyPurchased.length) {
        const perUserPurchKey = `purchasedCourses_${userKey}`;
        const existingP = JSON.parse(localStorage.getItem(perUserPurchKey) || '[]');
        const mergedP = Array.isArray(existingP) ? [...existingP] : [];
        legacyPurchased.forEach((p: any) => {
          if (!mergedP.some((m: any) => m.courseId === p.courseId && m.purchaseDate === p.purchaseDate)) {
            mergedP.push(p);
          }
        });
        localStorage.setItem(perUserPurchKey, JSON.stringify(mergedP));
        localStorage.removeItem('purchasedCourses');
      }
    } catch {}
  };

  useEffect(() => {
    // Check for stored token on mount
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        migrateLocalKeys(user);
        setAuthState({
          user,
          token,
          isAuthenticated: true,
          loading: false,
        });
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setAuthState(prev => ({ ...prev, loading: false }));
      }
    } else {
      setAuthState(prev => ({ ...prev, loading: false }));
    }
  }, []);

  const login = async (credentials: LoginCredentials): Promise<User> => {
    try {
      const response = await authService.login(credentials);
      const { user, token } = response;
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      setAuthState({
        user,
        token,
        isAuthenticated: true,
        loading: false,
      });
      
      migrateLocalKeys(user);
      
      return user;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const register = async (data: RegisterData) => {
    try {
      await authService.register(data);
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setAuthState({
        user: null,
        token: null,
        isAuthenticated: false,
        loading: false,
      });
    }
  };

  const updateUser = (user: User) => {
    localStorage.setItem('user', JSON.stringify(user));
    setAuthState(prev => ({ ...prev, user }));
  };

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
