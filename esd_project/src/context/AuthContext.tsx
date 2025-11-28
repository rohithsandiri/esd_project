import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { HTTPUtils } from '../utils/httpUtils';
import type { User } from '../model/models';

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (username: string, password: string) => Promise<void>;
    loginWithGoogle: (credential: string) => Promise<void>;
    logout: () => Promise<void>;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Create a separate component for the provider to help with Fast Refresh
const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    const loadUser = useCallback(async () => {
        try {
            const res = await HTTPUtils.get('/api/auth/me');
            const u = (res?.user ?? null) as User | null;
            return u;
        } catch {
            return null;
        }
    }, []);

    useEffect(() => {
        let cancelled = false;
        
        const bootstrap = async () => {
            try {
                const u = await loadUser();
                if (!cancelled) {
                    if (u) {
                        localStorage.setItem('user', JSON.stringify(u));
                        setUser(u);
                    } else {
                        const stored = localStorage.getItem('user');
                        if (stored) {
                            try { setUser(JSON.parse(stored)); } catch { setUser(null); }
                        } else {
                            setUser(null);
                        }
                    }
                }
            } catch (error) {
                console.error('Auth bootstrap error:', error);
                const stored = localStorage.getItem('user');
                if (stored) {
                    try { setUser(JSON.parse(stored)); } catch { setUser(null); }
                } else {
                    setUser(null);
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        bootstrap();
        return () => { cancelled = true; };
    }, [loadUser]);

    const login = useCallback(async (username: string, password: string) => {
        setLoading(true);
        try {
            const res = await HTTPUtils.post('/api/auth/login', { username, password });
            const token = res?.token as string | undefined;
            const u = (res?.user ?? { username }) as User;
            if (token) localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(u));
            setUser(u);
        } finally {
            setLoading(false);
        }
    }, []);

    const loginWithGoogle = useCallback(async (credential: string) => {
        window.location.href = 'http://localhost:8080/oauth2/authorization/google';
    }, []);

    const logout = useCallback(async () => {
        setLoading(true);
        try {
            // Clear all auth state on the client side first
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            setUser(null);
            
            try {
                // Call the server-side logout endpoint
                await fetch('http://localhost:8080/logout', {
                    method: 'POST',
                    credentials: 'include', // Important for including cookies
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
            } catch (error) {
                console.error('Logout error:', error);
                // Continue with redirect even if server logout fails
            }
            
            // Redirect to login page with a full page reload to ensure all state is cleared
            window.location.href = 'http://localhost:5173/login';
        } finally {
            setLoading(false);
        }
    }, []);

    const value = React.useMemo(() => ({
        user,
        isAuthenticated: !!user,
        login,
        loginWithGoogle,
        logout,
        loading
    }), [user, login, loginWithGoogle, logout, loading]);

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

// Export the provider as a named export
export { AuthProvider };

// Export the hook separately
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};