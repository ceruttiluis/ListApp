import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext(null);

const VALID_CREDENTIALS = { username: 'admin', password: '123' };
const AUTH_KEY = '@listapp_auth';

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(AUTH_KEY);
        if (stored !== null && stored !== false) setIsLoggedIn(true);
      } catch (_) { }
      setIsLoading(false);
    })();
  }, []);

  const login = async (username, password) => {
    if (
      username.trim() === VALID_CREDENTIALS.username &&
      password === VALID_CREDENTIALS.password
    ) {
      await AsyncStorage.setItem(AUTH_KEY, 'true');
      setIsLoggedIn(true);
      return { success: true };
    }
    return { success: false, message: 'Usuário ou senha incorretos.' };
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem(AUTH_KEY);
    } catch (_) { }
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
