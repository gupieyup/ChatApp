import { useState, useEffect } from 'react';
import { AuthService } from '../services/auth/AuthService';

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const user = await AuthService.getCurrentUser();
      if (user) {
        setCurrentUser(user);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Error checking auth:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (username: string, password: string) => {
    const result = await AuthService.login(username, password);
    if (result.success) {
      setCurrentUser(username);
      setIsAuthenticated(true);
    }
    return result;
  };

  const register = async (username: string, password: string) => {
    const result = await AuthService.register(username, password);
    if (result.success) {
      setCurrentUser(username);
      setIsAuthenticated(true);
    }
    return result;
  };

  const logout = async () => {
    await AuthService.logout();
    setCurrentUser(null);
    setIsAuthenticated(false);
  };

  return {
    isAuthenticated,
    currentUser,
    isLoading,
    login,
    register,
    logout,
  };
};