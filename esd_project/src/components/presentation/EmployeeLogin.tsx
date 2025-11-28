import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

const EmployeeLogin: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  // Show error message if redirected from OAuth2 failure handler
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('error') === 'true') {
      setError('User does not exist. Please contact your administrator.');
    } else {
      setError(null);
    }
  }, [location.search]);

  const handleGoogleLogin = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.href = 'http://localhost:8080/oauth2/authorization/google';
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-logo">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" fill="#4285F4"/>
            <path d="M19.64 10.08H12V14.16H16.24C15.96 15.4 15.28 16.48 14.32 17.24V19.72H16.88C18.48 18.24 19.64 15.96 19.64 13.16C19.64 12.28 19.52 11.44 19.32 10.64L19.64 10.08Z" fill="#34A853"/>
            <path d="M5.84 12.24C5.84 11.6 5.92 10.96 6.12 10.36L6 9.8H3.28C2.56 11.2 2.12 12.76 2.12 14.36C2.12 15.96 2.56 17.52 3.28 18.92L5.52 18.32C5.32 17.72 5.2 17.08 5.2 16.44C5.2 15.8 5.32 15.16 5.6 14.56L5.84 12.24Z" fill="#FBBC05"/>
            <path d="M12 5.76C13.16 5.76 14.24 6.12 15.16 6.8L17.8 4.16C16.28 2.8 14.24 2 12 2C9.24 2 6.8 3.2 5 5.2L7.08 7.28C7.96 5.68 9.84 4.8 12 4.8C13.4 4.8 14.72 5.2 15.84 5.96L17.16 4.64C16.16 3.8 14.88 3.2 13.52 3.2C11.96 3.2 10.48 3.76 9.28 4.8L11.36 6.88C11.76 6.32 12.36 6 13 6C13.64 6 14.24 6.2 14.72 6.56L15.2 6.96C14.56 6.4 13.8 6.08 13 6.08C11.8 6.08 10.72 6.6 9.96 7.44L12 9.48V5.76Z" fill="#EA4335"/>
          </svg>
        </div>
        <h1 className="login-title">Welcome to ERP System</h1>
        <p className="login-subtitle">Sign in with your company account to continue</p>
        
        {error && (
          <div className="login-error" role="alert" aria-live="polite">
            {error}
          </div>
        )}

        <button 
          className="google-signin-button"
          onClick={handleGoogleLogin}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          <span>Sign in with Google</span>
        </button>

        <div className="login-footer">
          <p>© {new Date().getFullYear()} Company Name. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default EmployeeLogin;
