import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home_Professional';
import Login from './pages/Login_Professional';
import Signup from './pages/Signup_Professional';
import Dashboard from './pages/Dashboard_Professional';
import History from './pages/History_Professional';
import Settings from './pages/Settings_Professional';
import Profile from './pages/Profile_Professional';
import About from './pages/About';
import Contact from './pages/Contact';
import { ResearchProvider } from './contexts/ResearchContext';
import './styles/professional-dark-theme.css';

const AppRouter: React.FC = () => {
  // Reactive authentication check - initialize synchronously
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    // Check localStorage synchronously on initial render
    return localStorage.getItem('isAuthenticated') === 'true' &&
           localStorage.getItem('authToken') &&
           localStorage.getItem('userData');
  });

  useEffect(() => {
    // Check authentication status on mount and when localStorage changes
    const checkAuth = () => {
      const authStatus = localStorage.getItem('isAuthenticated') === 'true' &&
                        localStorage.getItem('authToken') &&
                        localStorage.getItem('userData');
      setIsAuthenticated(authStatus);
    };

    // Listen for storage changes (in case login happens in another tab)
    window.addEventListener('storage', checkAuth);

    // Custom event for when login happens in the same tab
    window.addEventListener('authChange', checkAuth);

    return () => {
      window.removeEventListener('storage', checkAuth);
      window.removeEventListener('authChange', checkAuth);
    };
  }, []);

  return (
    <Router>
      <ResearchProvider>
        <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/about" element={
          <Layout>
            <About />
          </Layout>
        } />
        <Route path="/contact" element={
          <Layout>
            <Contact />
          </Layout>
        } />
        
        {/* Protected Routes */}
        <Route path="/dashboard" element={
          isAuthenticated ? (
            <Layout>
              <Dashboard />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        } />
        
        <Route path="/history" element={
          isAuthenticated ? (
            <Layout>
              <History />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        } />
        
        <Route path="/settings" element={
          isAuthenticated ? (
            <Layout>
              <Settings />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        } />
        
        <Route path="/profile" element={
          isAuthenticated ? (
            <Layout>
              <Profile />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        } />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ResearchProvider>
    </Router>
  );
};

export default AppRouter;
