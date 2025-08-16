// movies-app/src/app/contexts/AuthContext.js
'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check for existing session
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        const parsedUser = JSON.parse(userData);
        if (parsedUser.isLoggedIn) {
          setUser(parsedUser);
        }
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Mock login validation
    if (email === 'demo@moviestream.com' && password === 'demo123') {
      const userData = {
        email,
        name: 'Demo User',
        isLoggedIn: true
      };
      
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      router.push('/');
      return userData;
    } else if (email && password) {
      const userData = {
        email,
        name: email.split('@')[0],
        isLoggedIn: true
      };
      
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      router.push('/');
      return userData;
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const register = async (userData) => {
    const user = {
      email: userData.email,
      name: `${userData.firstName} ${userData.lastName}`,
      isLoggedIn: true
    };
    
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
    router.push('/');
    return user;
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
    router.push('/auth/login');
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}