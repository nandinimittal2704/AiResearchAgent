import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Brain, Menu, X, LogOut, User, Settings, History, Search, Mail, Globe } from 'lucide-react';
import '../styles/black-white-theme.css';

interface LayoutProps {
  children: React.ReactNode;
}

interface NavigationItem {
  name: string;
  href: string;
  icon: any;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const profileDropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const navigationItems: NavigationItem[] = [
    { name: 'Dashboard', href: '/dashboard', icon: Search },
    { name: 'History', href: '/history', icon: History },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  useEffect(() => {
    const authStatus = localStorage.getItem('isAuthenticated') === 'true';
    setIsAuthenticated(authStatus);
  }, []);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target as Node)) {
        setIsProfileDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    setIsAuthenticated(false);
    navigate('/login');
  };

  const isActivePath = (path: string) => {
    return location.pathname === path;
  };

  const isDashboardPage = location.pathname === '/dashboard';
  const isHistoryPage = location.pathname === '/history';
  const isSettingsPage = location.pathname === '/settings';
  const isProfilePage = location.pathname === '/profile';
  const shouldShowSidebar = isDashboardPage || isHistoryPage || isSettingsPage || isProfilePage;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-y-auto">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500/3 rounded-full blur-2xl"></div>
      </div>
      <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 backdrop-blur-xl border-b border-slate-700/50 shadow-2xl">
        <div className="px-6 py-4 w-full">
          <div className="flex items-center justify-between">
            {/* Logo - Left */}
            <div className="flex items-center gap-4">
              <Link to="/" className="flex items-center gap-3 group">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-xl blur opacity-75"></div>
                  <div className="relative bg-gradient-to-r from-cyan-500 to-blue-600 p-2 rounded-xl shadow-lg">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                    AI Research Agent
                  </h1>
                  <p className="text-xs text-slate-400 font-medium">Transform Your Research</p>
                </div>
              </Link>
            </div>

            {/* Center Space */}
            <div className="flex-1"></div>

            {/* Navigation & Auth - Right */}
            <nav className="hidden lg:flex items-center gap-6">
              <Link 
                to="/" 
                className="relative px-4 py-2 text-slate-300 hover:text-cyan-400 transition-all duration-300 group font-medium"
              >
                <span>Home</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link 
                to="/about" 
                className="relative px-4 py-2 text-slate-300 hover:text-cyan-400 transition-all duration-300 group font-medium"
              >
                <span>About</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link 
                to="/contact" 
                className="relative px-4 py-2 text-slate-300 hover:text-cyan-400 transition-all duration-300 group font-medium"
              >
                <span>Contact</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </nav>

            {/* Auth Buttons */}
            <div className="flex items-center gap-4 ml-6">
              {/* Profile Link - Always visible on home page */}
              {location.pathname === '/' && (
                <Link to="/profile" className="p-2 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-slate-200 transition-all duration-300 border border-slate-600/50">
                  <User className="w-5 h-5" />
                </Link>
              )}
              
              {isAuthenticated ? (
                <>
                  {/* Profile Dropdown */}
                  <div className="relative" ref={profileDropdownRef}>
                    <button
                      onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                      className="w-10 h-10 rounded-xl bg-gradient-to-r from-slate-700 to-slate-600 flex items-center justify-center shadow-lg border border-slate-500/50 hover:border-cyan-500/50 transition-all duration-300"
                    >
                      <User className="w-5 h-5 text-slate-200 hover:text-cyan-400 transition-colors" />
                    </button>

                    {/* Dropdown Menu */}
                    {isProfileDropdownOpen && (
                      <div className="absolute right-0 mt-2 w-48 bg-slate-800 border border-slate-600/50 rounded-xl shadow-2xl backdrop-blur-xl z-50">
                        <div className="py-2">
                          <Link
                            to="/profile"
                            onClick={() => setIsProfileDropdownOpen(false)}
                            className="flex items-center gap-3 px-4 py-3 text-slate-200 hover:bg-slate-700/50 hover:text-cyan-400 transition-all duration-300"
                          >
                            <User className="w-4 h-4" />
                            <span className="font-medium">View Profile</span>
                          </Link>
                          <hr className="border-slate-600/50 my-1" />
                          <button
                            onClick={() => {
                              setIsProfileDropdownOpen(false);
                              handleLogout();
                            }}
                            className="flex items-center gap-3 px-4 py-3 text-slate-200 hover:bg-red-600/20 hover:text-red-400 transition-all duration-300 w-full text-left"
                          >
                            <LogOut className="w-4 h-4" />
                            <span className="font-medium">Logout</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="px-4 py-2 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-slate-200 font-medium transition-all duration-300 border border-slate-600/50 backdrop-blur-sm"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-medium transition-all duration-300 transform hover:scale-105 shadow-lg border border-cyan-500/50"
                  >
                    Get Started Free
                  </Link>
                </>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-slate-200 transition-all duration-300 border border-slate-600/50"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden bg-slate-900/95 backdrop-blur-xl border-t border-slate-700/50 mt-4 rounded-b-2xl">
              <div className="px-4 py-6 space-y-2">
                <Link
                  to="/about"
                  className="block px-4 py-3 text-slate-300 hover:bg-slate-800/50 hover:text-cyan-400 rounded-xl transition-all duration-300 font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5" />
                    <span>About</span>
                  </div>
                </Link>
                <Link
                  to="/contact"
                  className="block px-4 py-3 text-slate-300 hover:bg-slate-800/50 hover:text-cyan-400 rounded-xl transition-all duration-300 font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5" />
                    <span>Contact</span>
                  </div>
                </Link>
                {!isAuthenticated && (
                  <>
                    <hr className="border-slate-700/50 my-4" />
                    <Link
                      to="/login"
                      className="block px-4 py-3 text-slate-300 hover:bg-slate-800/50 hover:text-cyan-400 rounded-xl transition-all duration-300 font-medium"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <div className="flex items-center gap-3">
                        <User className="w-5 h-5" />
                        <span>Sign In</span>
                      </div>
                    </Link>
                    <Link
                      to="/signup"
                      className="block px-4 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-xl transition-all duration-300 font-medium"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <div className="flex items-center gap-3">
                        <Brain className="w-5 h-5" />
                        <span>Get Started Free</span>
                      </div>
                    </Link>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Sidebar */}
      <aside className={`fixed left-0 top-24 h-[calc(100vh-120px)] w-64 z-40 transform transition-all duration-500 ease-out ${
        shouldShowSidebar ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="h-full bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 backdrop-blur-xl border-r border-slate-700/50 shadow-2xl rounded-2xl">

          {/* Navigation */}
          <nav className="p-4">
            <ul className="space-y-2">
              {navigationItems.map((item, index) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className={`group relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                      isActivePath(item.href)
                        ? 'bg-gradient-to-r from-cyan-600/20 to-blue-600/20 border border-cyan-500/30 text-cyan-200 shadow-lg'
                        : 'text-slate-300 hover:bg-slate-800/50 hover:text-white hover:shadow-lg'
                    }`}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className={`p-1.5 rounded-lg transition-all duration-300 ${
                      isActivePath(item.href)
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white'
                        : 'bg-slate-700/50 text-slate-400 group-hover:bg-slate-600 group-hover:text-cyan-400'
                    }`}>
                      <item.icon className="w-4 h-4" />
                    </div>
                    <span className="font-medium">{item.name}</span>
                    {isActivePath(item.href) && (
                      <div className="absolute right-3 w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Footer */}
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-700/50">
            <div className="text-center">
              <p className="text-xs text-slate-400 font-medium">
                AI Research Agent
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Version 1.0.0
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Overlay */}
      {shouldShowSidebar && (
        <div className="fixed inset-0 bg-black/20 z-30 pointer-events-none" />
      )}

      {/* Main Content */}
      <main className={`relative z-10 pt-24 transition-all duration-500 ${
        shouldShowSidebar ? 'ml-64' : 'ml-0'
      }`}>
        <div className="min-h-screen">
          <div className="max-w-7xl mx-auto px-6 py-8">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;
