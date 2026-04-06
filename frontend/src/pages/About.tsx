import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Star, Users, Award, Target, User, LogOut, Mail, Phone } from 'lucide-react';
import { useState, useEffect } from 'react';
import '../styles/modern-theme.css';

const About: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const authStatus = localStorage.getItem('isAuthenticated') === 'true';
    setIsAuthenticated(authStatus);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    setIsAuthenticated(false);
  };

  const team = [
    {
      name: 'Garima Juneja',
      role: 'CEO & Founder',
      description: 'Full-stack developer specializing in AI systems and cloud architecture.',
      avatar: 'GJ',
      email: 'junejag51@gmail.com',
      phone: '+91 9518013430'
    }
  ];

  const values = [
    {
      icon: <Target className="w-6 h-6" />,
      title: 'Mission-Driven',
      description: 'We are committed to democratizing research through AI technology.'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'User-Centric',
      description: 'Our users are at the heart of everything we build and improve.'
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: 'Excellence',
      description: 'We strive for excellence in every aspect of our platform.'
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: 'Innovation',
      description: 'Pushing the boundaries of what AI can achieve in research.'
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
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 backdrop-blur-xl border-b border-slate-700/50 shadow-2xl">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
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
                  {/* User Avatar */}
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-slate-700 to-slate-600 flex items-center justify-center shadow-lg border border-slate-500/50">
                    <User className="w-5 h-5 text-slate-200" />
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-medium transition-all duration-300 transform hover:scale-105 shadow-lg border border-red-500/50"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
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
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">About AI Research Agent</h1>
          <p className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
            We're on a mission to revolutionize research with cutting-edge AI technology, making comprehensive insights accessible to everyone.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Our Story</h2>
              <div className="space-y-4 text-slate-400">
                <p className="text-lg leading-relaxed">
                  Founded in 2024, AI Research Agent emerged from a simple observation: researchers, students, and professionals were spending countless hours gathering and synthesizing information from across the web.
                </p>
                <p className="text-lg leading-relaxed">
                  Our team of AI researchers and developers came together with a shared vision: to create an intelligent assistant that could automate tedious aspects of research while maintaining the depth and accuracy that professionals demand.
                </p>
                <p className="text-lg leading-relaxed">
                  Today, we're proud to serve thousands of researchers worldwide, helping them save time, discover insights, and accelerate their work across countless domains.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 text-center hover:border-slate-600/50 transition-all duration-300 transform hover:scale-105">
                <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-3">10K+</div>
                <div className="text-slate-400 font-medium">Active Users</div>
              </div>
              <div className="p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 text-center hover:border-slate-600/50 transition-all duration-300 transform hover:scale-105">
                <div className="text-4xl font-bold bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent mb-3">50M+</div>
                <div className="text-slate-400 font-medium">Sources Analyzed</div>
              </div>
              <div className="p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 text-center hover:border-slate-600/50 transition-all duration-300 transform hover:scale-105">
                <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-3">99.9%</div>
                <div className="text-slate-400 font-medium">Accuracy Rate</div>
              </div>
              <div className="p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 text-center hover:border-slate-600/50 transition-all duration-300 transform hover:scale-105">
                <div className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent mb-3">24/7</div>
                <div className="text-slate-400 font-medium">Availability</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Meet Our Team</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              The passionate people behind AI Research Agent
            </p>
          </div>
          <div className="flex justify-center">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
              {team.map((member, index) => (
                <div
                  key={index}
                  className="group p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 hover:border-slate-600/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl text-center"
                >
                  <div className="w-20 h-20 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300">
                    <span className="text-2xl font-bold text-white">{member.avatar}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-200 transition-colors duration-300">{member.name}</h3>
                  <p className="text-cyan-400 mb-4 font-medium group-hover:text-cyan-300 transition-colors duration-300">{member.role}</p>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4 group-hover:text-slate-300 transition-colors duration-300">{member.description}</p>
                  
                  {/* Contact Information */}
                  <div className="space-y-2">
                    {member.email && (
                      <div className="flex items-center justify-center gap-2 text-slate-400 hover:text-cyan-300 transition-colors duration-300">
                        <Mail className="w-4 h-4" />
                        <span className="text-sm">{member.email}</span>
                      </div>
                    )}
                    {member.phone && (
                      <div className="flex items-center justify-center gap-2 text-slate-400 hover:text-cyan-300 transition-colors duration-300">
                        <Phone className="w-4 h-4" />
                        <span className="text-sm">{member.phone}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Our Values</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="group p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 hover:border-slate-600/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-200 transition-colors duration-300">{value.title}</h3>
                <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors duration-300">{value.description}</p>
              </div>
            ))}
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
                <li><Link to="/#features" className="hover:text-cyan-300 transition-colors">Features</Link></li>
                <li><Link to="/#pricing" className="hover:text-cyan-300 transition-colors">Pricing</Link></li>
                <li><Link to="/#api" className="hover:text-cyan-300 transition-colors">API</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-cyan-400">Company</h3>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link to="/about" className="hover:text-cyan-300 transition-colors">About</Link></li>
                <li><Link to="/#blog" className="hover:text-cyan-300 transition-colors">Blog</Link></li>
                <li><Link to="/#careers" className="hover:text-cyan-300 transition-colors">Careers</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-cyan-400">Support</h3>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link to="/#help" className="hover:text-cyan-300 transition-colors">Help Center</Link></li>
                <li><Link to="/contact" className="hover:text-cyan-300 transition-colors">Contact</Link></li>
                <li><Link to="/#status" className="hover:text-cyan-300 transition-colors">Status</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-700/50 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="text-slate-400 text-sm">
                © 2026 AI Research Agent. All rights reserved.
              </div>
              <div className="flex gap-6 mt-4 md:mt-0">
                <Link to="/#privacy" className="text-slate-400 hover:text-cyan-300 text-sm transition-colors">Privacy</Link>
                <Link to="/#terms" className="text-slate-400 hover:text-cyan-300 text-sm transition-colors">Terms</Link>
                <Link to="/#cookies" className="text-slate-400 hover:text-cyan-300 text-sm transition-colors">Cookies</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;
