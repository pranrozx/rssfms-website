
import React, { createContext, useContext, useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient.js';

const AdminAuthContext = createContext();

export function AdminAuthProvider({ children }) {
  const [currentAdmin, setCurrentAdmin] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Session persistence on app load by checking localStorage
    const savedToken = localStorage.getItem('admin_auth_token');
    
    if (savedToken && pb.authStore.isValid) {
      setCurrentAdmin(pb.authStore.model);
    } else if (!pb.authStore.isValid) {
      localStorage.removeItem('admin_auth_token');
      setCurrentAdmin(null);
    } else {
      setCurrentAdmin(pb.authStore.model);
    }
    
    setIsLoading(false);

    // Sync state if auth store changes from elsewhere
    const unsubscribe = pb.authStore.onChange((token, model) => {
      setCurrentAdmin(model);
      if (token) {
        localStorage.setItem('admin_auth_token', token);
      } else {
        localStorage.removeItem('admin_auth_token');
      }
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const login = async (email, password) => {
    console.log(`[AdminAuth] Attempting login for email: ${email}`);
    try {
      // 1) Use pb.collection('admin_users').authWithPassword
      const authData = await pb.collection('admin_users').authWithPassword(email, password, { $autoCancel: false });
      
      // 2) Store auth token in localStorage
      localStorage.setItem('admin_auth_token', authData.token);
      
      console.log('[AdminAuth] Login successful.');
      return authData;
    } catch (err) {
      console.error('[AdminAuth] Login failed:', err);
      
      // Ensure error messages are descriptive
      if (err.status === 400 || err.status === 401) {
        throw new Error('Invalid email or password. Please verify your credentials and try again.');
      } else if (err.status === 403) {
        throw new Error('Access denied. You do not have permission to access the admin portal.');
      }
      
      throw new Error(err.message || 'An unexpected error occurred during authentication.');
    }
  };

  const logout = () => {
    console.log('[AdminAuth] Logging out current admin.');
    
    // 4) Implement logout that clears localStorage and resets state
    pb.authStore.clear();
    localStorage.removeItem('admin_auth_token');
    setCurrentAdmin(null);
  };

  const value = {
    currentAdmin,
    login,
    logout,
    isAuthenticated: !!currentAdmin && pb.authStore.isValid,
    isLoading
  };

  return (
    <AdminAuthContext.Provider value={value}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export const useAdminAuth = () => useContext(AdminAuthContext);
