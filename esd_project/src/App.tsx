import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import './App.css';
import EmployeeLogin from './components/presentation/EmployeeLogin';
import EmployeeDashboard from './components/containers/EmployeeDashboard';
import { useAuth } from './context/AuthContext';
import Layout from './components/ui/Layout';
import { ToastProvider } from './components/ui/ToastProvider';

// Protected Route Component
const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <div className="skeleton" />;
  }

  if (!isAuthenticated) {
    // Redirect to /login but save the current location they were trying to go to
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

// Public Route Component (for login)
const PublicRoute = ({ children }: { children: JSX.Element }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div className="skeleton" />;
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
};

// Root route handler component
const RootRedirect = () => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return <div className="skeleton" />;
  }
  
  return isAuthenticated ? <Navigate to="/home" replace /> : <Navigate to="/login" replace />;
};

// Home route component
const Home = () => (
  <Layout>
    <EmployeeDashboard />
  </Layout>
);

function AppContent() {
  return (
    <Routes>
      {/* Root path - redirect based on auth status */}
      <Route path="/" element={<RootRedirect />} />
      
      {/* Public route - only accessible when not authenticated */}
      <Route path="/login" element={
        <PublicRoute>
          <EmployeeLogin />
        </PublicRoute>
      } />
      
      {/* Protected routes - only accessible when authenticated */}
      <Route path="/home" element={
        <ProtectedRoute>
          <Home />
        </ProtectedRoute>
      } />
      
      {/* Catch-all route - redirect to appropriate path based on auth */}
      <Route path="*" element={<RootRedirect />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </Router>
  );
}

export default App
