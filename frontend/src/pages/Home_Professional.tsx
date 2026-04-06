import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Brain, Search, Zap, Globe, FileText, ArrowRight, Play, Sparkles, CheckCircle, BarChart, Clock, Menu, X, User, LogOut, Mail } from 'lucide-react';
import { useState, useEffect } from 'react';
import '../styles/modern-theme.css';

const Home: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const profileDropdownRef = useRef<HTMLDivElement>(null);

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
  };
  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'AI-Powered Research',
      description: 'Advanced artificial intelligence analyzes and synthesizes information from multiple sources with unprecedented accuracy.',
      gradient: 'from-cyan-500 to-blue-600'
    },
    {
      icon: <Search className="w-8 h-8" />,
      title: 'Real-Time Web Search',
      description: 'Access the latest information from across the web with our advanced search capabilities and comprehensive source coverage.',
      gradient: 'from-blue-500 to-purple-600'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Lightning Fast',
      description: 'Get comprehensive research reports in seconds, not hours. Our AI works at the speed of thought to deliver instant insights.',
      gradient: 'from-cyan-600 to-blue-700'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Global Sources',
      description: 'Access information from thousands of verified sources across the internet in real-time, ensuring comprehensive coverage.',
      gradient: 'from-blue-600 to-purple-700'
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'Professional Reports',
      description: 'Generate comprehensive, well-structured research reports with proper citations, analysis, and actionable insights.',
      gradient: 'from-cyan-700 to-blue-800'
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Smart Insights',
      description: 'AI-powered analysis provides deeper insights and connections you might have missed, enhancing your research quality.',
      gradient: 'from-purple-600 to-blue-700'
    }
  ];

  const stats = [
    { number: '10K+', label: 'Research Reports Generated', icon: <FileText className="w-5 h-5" /> },
    { number: '50M+', label: 'Sources Analyzed', icon: <Globe className="w-5 h-5" /> },
    { number: '99.9%', label: 'Accuracy Rate', icon: <BarChart className="w-5 h-5" /> },
    { number: '24/7', label: 'Availability', icon: <Clock className="w-5 h-5" /> }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Research Analyst',
      content: 'AI Research Agent has transformed how I conduct research. What used to take hours now takes minutes.',
      avatar: 'SJ'
    },
    {
      name: 'Michael Chen',
      role: 'Data Scientist',
      content: 'The accuracy and comprehensiveness of the reports are outstanding. It\'s like having a research assistant.',
      avatar: 'MC'
    },
    {
      name: 'Emily Davis',
      role: 'Marketing Manager',
      content: 'This tool has become indispensable for our team. The insights it provides are invaluable.',
      avatar: 'ED'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500/3 rounded-full blur-2xl"></div>
      </div>
      {/* Professional Header */}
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

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto animate-fade-in">
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl blur opacity-75"></div>
              <div className="relative bg-gradient-to-r from-cyan-500 to-blue-600 p-3 rounded-2xl shadow-2xl">
                <Brain className="w-12 h-12 text-white" />
              </div>
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            AI Research Agent
          </h1>

          <h2 className="text-2xl md:text-4xl font-bold text-white mb-6">
            Transform Your Research with
            <span className="block text-cyan-400">
              Cutting-Edge AI
            </span>
          </h2>

          <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            Get comprehensive, accurate, and insightful research reports in seconds. Our AI searches the web, analyzes sources, and delivers professional-grade reports instantly.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              to={isAuthenticated ? "/dashboard" : "/signup"}
              className="group px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-bold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-2xl border border-cyan-500/50 flex items-center gap-3"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to={isAuthenticated ? "/dashboard" : "/login"}
              className="px-8 py-4 bg-slate-800/50 hover:bg-slate-700/50 text-slate-200 font-bold rounded-xl transition-all duration-300 border border-slate-600/50 backdrop-blur-sm flex items-center gap-3"
            >
              <Play className="w-5 h-5" />
              View Demo
            </Link>
          </div>

          <div className="mt-12 flex justify-center">
            <div className="flex items-center gap-8 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>14-day free trial</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="group text-center p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 hover:border-slate-600/50 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex justify-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl shadow-lg flex items-center justify-center text-white group-hover:shadow-xl transition-all duration-300">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-3 group-hover:from-cyan-300 group-hover:to-blue-300 transition-all duration-300">
                  {stat.number}
                </div>
                <div className="text-slate-400 text-sm md:text-base font-medium group-hover:text-slate-300 transition-colors duration-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Powerful Features
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Everything you need for comprehensive research, powered by advanced AI technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 hover:border-slate-600/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:-translate-y-2"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                  <div className="text-white">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-200 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors duration-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              How It Works
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Get comprehensive research reports in three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group text-center p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 hover:border-slate-600/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-700 flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300">
                <span className="text-3xl font-bold text-white">1</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-200 transition-colors duration-300">Enter Your Query</h3>
              <p className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                Simply type in what you want to research - from complex topics to simple questions
              </p>
            </div>

            <div className="group text-center p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 hover:border-slate-600/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-700 flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300">
                <span className="text-3xl font-bold text-white">2</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-200 transition-colors duration-300">AI Research</h3>
              <p className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                Our AI searches the web, analyzes sources, and synthesizes information in real-time
              </p>
            </div>

            <div className="group text-center p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 hover:border-slate-600/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-700 flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300">
                <span className="text-3xl font-bold text-white">3</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-200 transition-colors duration-300">Get Your Report</h3>
              <p className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                Receive a comprehensive, well-structured research report with citations and insights
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Trusted by Researchers Worldwide
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              See what our users have to say about their experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="group p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 hover:border-slate-600/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl"
              >
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold mr-4 shadow-lg group-hover:shadow-xl transition-all duration-300">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-xl group-hover:text-cyan-200 transition-colors duration-300">{testimonial.name}</div>
                    <div className="text-slate-400 text-lg group-hover:text-slate-300 transition-colors duration-300">{testimonial.role}</div>
                  </div>
                </div>
                <p className="text-slate-300 italic text-lg group-hover:text-slate-200 transition-colors duration-300">
                  "{testimonial.content}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="p-12 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-3xl border border-slate-700/50 shadow-2xl text-center">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Ready to Transform Your Research?
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Join thousands of researchers who are already using AI Research Agent to accelerate their work
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                to="/signup"
                className="group px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-bold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-2xl border border-cyan-500/50 flex items-center justify-center gap-3"
              >
                Start Your Free Trial
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/login"
                className="px-8 py-4 bg-slate-800/50 hover:bg-slate-700/50 text-slate-200 font-bold rounded-xl transition-all duration-300 border border-slate-600/50 backdrop-blur-sm flex items-center justify-center gap-3"
              >
                View Live Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 backdrop-blur-xl border-t border-slate-700/50 py-12 px-6 mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg blur opacity-60"></div>
                  <div className="relative bg-gradient-to-r from-cyan-500 to-blue-600 p-1.5 rounded-lg shadow-lg">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <span className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    AI Research Agent
                  </span>
                  <p className="text-xs text-slate-400">Version 1.0.0</p>
                </div>
              </div>
              <p className="text-slate-400 text-sm">
                Transform your research with cutting-edge AI technology.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-cyan-400">Product</h3>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link to="/features" className="hover:text-cyan-300 transition-colors">Features</Link></li>
                <li><Link to="/pricing" className="hover:text-cyan-300 transition-colors">Pricing</Link></li>
                <li><Link to="/api" className="hover:text-cyan-300 transition-colors">API</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-cyan-400">Company</h3>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link to="/about" className="hover:text-cyan-300 transition-colors">About</Link></li>
                <li><Link to="/blog" className="hover:text-cyan-300 transition-colors">Blog</Link></li>
                <li><Link to="/careers" className="hover:text-cyan-300 transition-colors">Careers</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-cyan-400">Support</h3>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link to="/help" className="hover:text-cyan-300 transition-colors">Help Center</Link></li>
                <li><Link to="/contact" className="hover:text-cyan-300 transition-colors">Contact</Link></li>
                <li><Link to="/status" className="hover:text-cyan-300 transition-colors">Status</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-700/50 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="text-slate-400 text-sm">
                © 2026 AI Research Agent. All rights reserved.
              </div>
              <div className="flex gap-6 mt-4 md:mt-0">
                <Link to="/privacy" className="text-slate-400 hover:text-cyan-300 text-sm transition-colors">Privacy</Link>
                <Link to="/terms" className="text-slate-400 hover:text-cyan-300 text-sm transition-colors">Terms</Link>
                <Link to="/cookies" className="text-slate-400 hover:text-cyan-300 text-sm transition-colors">Cookies</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
