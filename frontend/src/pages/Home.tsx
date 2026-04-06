import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Search, Zap, Globe, FileText, ArrowRight, Play, Sparkles } from 'lucide-react';
import '../styles/black-white-theme.css';

const Home: React.FC = () => {
  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'AI-Powered Research',
      description: 'Advanced artificial intelligence analyzes and synthesizes information from multiple sources.',
      gradient: 'from-cyan-500 to-blue-600'
    },
    {
      icon: <Search className="w-8 h-8" />,
      title: 'Real-Time Web Search',
      description: 'Access the latest information from across the web with our advanced search capabilities.',
      gradient: 'from-blue-500 to-purple-600'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Lightning Fast',
      description: 'Get comprehensive research reports in seconds, not hours. Our AI works at the speed of thought.',
      gradient: 'from-cyan-600 to-blue-700'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Global Sources',
      description: 'Access information from thousands of verified sources across the internet in real-time.',
      gradient: 'from-blue-600 to-purple-700'
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'Professional Reports',
      description: 'Generate comprehensive, well-structured research reports with proper citations and analysis.',
      gradient: 'from-cyan-700 to-blue-800'
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Smart Insights',
      description: 'AI-powered analysis provides deeper insights and connections you might have missed.',
      gradient: 'from-purple-600 to-blue-700'
    }
  ];

  const stats = [
    { number: '10K+', label: 'Research Reports Generated' },
    { number: '50M+', label: 'Sources Analyzed' },
    { number: '99.9%', label: 'Accuracy Rate' },
    { number: '24/7', label: 'Availability' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500/3 rounded-full blur-2xl"></div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto animate-fade-in">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl blur opacity-75"></div>
              <div className="relative bg-gradient-to-r from-cyan-500 to-blue-600 p-3 rounded-2xl shadow-2xl">
                <Brain className="w-12 h-12 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                AI Research Agent
              </h1>
              <p className="text-slate-400 font-medium">Powered by Advanced AI Technology</p>
            </div>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Transform Your Research with
            <span className="block bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Cutting-Edge AI
            </span>
          </h2>
          
          <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            Get comprehensive, accurate, and insightful research reports in seconds. Our AI searches the web, analyzes sources, and delivers professional-grade reports instantly.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              to="/signup"
              className="group px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-bold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-2xl border border-cyan-500/50 flex items-center gap-3"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/dashboard"
              className="px-8 py-4 bg-slate-800/50 hover:bg-slate-700/50 text-slate-200 font-bold rounded-xl transition-all duration-300 border border-slate-600/50 backdrop-blur-sm flex items-center gap-3"
            >
              <Play className="w-5 h-5" />
              View Demo
            </Link>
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
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-3 group-hover:from-cyan-300 group-hover:to-blue-300 transition-all duration-300">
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
                <span className="text-white text-3xl font-bold">1</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-200 transition-colors duration-300">Enter Your Query</h3>
              <p className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                Simply type in what you want to research - from complex topics to simple questions
              </p>
            </div>
            
            <div className="group text-center p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 hover:border-slate-600/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-700 flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300">
                <span className="text-white text-3xl font-bold">2</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-200 transition-colors duration-300">AI Research</h3>
              <p className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                Our AI searches the web, analyzes sources, and synthesizes information in real-time
              </p>
            </div>
            
            <div className="group text-center p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 hover:border-slate-600/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-700 flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300">
                <span className="text-white text-3xl font-bold">3</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-200 transition-colors duration-300">Get Your Report</h3>
              <p className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                Receive a comprehensive, well-structured research report with citations and insights
              </p>
            </div>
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
                to="/dashboard"
                className="px-8 py-4 bg-slate-800/50 hover:bg-slate-700/50 text-slate-200 font-bold rounded-xl transition-all duration-300 border border-slate-600/50 backdrop-blur-sm flex items-center justify-center gap-3"
              >
                View Live Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 backdrop-blur-xl border-t border-slate-700/50 py-8 px-6 mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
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
            <div className="text-slate-400 text-sm">
              © 2026 AI Research Agent. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
