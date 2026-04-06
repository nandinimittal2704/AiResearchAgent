import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Brain, Settings, User, LogOut, Bell, Shield, Palette, Database, HelpCircle, ChevronRight } from 'lucide-react';
import '../styles/professional-dark-theme.css';

const SettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('general');
  const navigate = useNavigate();

  // Load settings from localStorage with defaults
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('settings_darkMode');
    return saved ? JSON.parse(saved) : true;
  });

  const [autoSave, setAutoSave] = useState(() => {
    const saved = localStorage.getItem('settings_autoSave');
    return saved ? JSON.parse(saved) : true;
  });

  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('settings_language') || 'en';
  });

  // Privacy settings
  const [profileVisibility, setProfileVisibility] = useState(() => {
    const saved = localStorage.getItem('settings_profileVisibility');
    return saved ? JSON.parse(saved) : false;
  });

  const [shareResearchHistory, setShareResearchHistory] = useState(() => {
    const saved = localStorage.getItem('settings_shareResearchHistory');
    return saved ? JSON.parse(saved) : false;
  });

  const [analytics, setAnalytics] = useState(() => {
    const saved = localStorage.getItem('settings_analytics');
    return saved ? JSON.parse(saved) : true;
  });

  // Notification preferences
  const [emailNotifications, setEmailNotifications] = useState(() => {
    const saved = localStorage.getItem('settings_emailNotifications');
    return saved ? JSON.parse(saved) : true;
  });

  const [researchCompleteNotifications, setResearchCompleteNotifications] = useState(() => {
    const saved = localStorage.getItem('settings_researchCompleteNotifications');
    return saved ? JSON.parse(saved) : true;
  });

  const [weeklySummary, setWeeklySummary] = useState(() => {
    const saved = localStorage.getItem('settings_weeklySummary');
    return saved ? JSON.parse(saved) : false;
  });

  // Profile state
  const [userName, setUserName] = useState(() => {
    return localStorage.getItem('userName') || 'John Doe';
  });

  const [userEmail, setUserEmail] = useState(() => {
    return localStorage.getItem('userEmail') || 'john@example.com';
  });

  // Save settings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('settings_darkMode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem('settings_autoSave', JSON.stringify(autoSave));
  }, [autoSave]);

  useEffect(() => {
    localStorage.setItem('settings_language', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('settings_profileVisibility', JSON.stringify(profileVisibility));
  }, [profileVisibility]);

  useEffect(() => {
    localStorage.setItem('settings_shareResearchHistory', JSON.stringify(shareResearchHistory));
  }, [shareResearchHistory]);

  useEffect(() => {
    localStorage.setItem('settings_analytics', JSON.stringify(analytics));
  }, [analytics]);

  useEffect(() => {
    localStorage.setItem('settings_emailNotifications', JSON.stringify(emailNotifications));
  }, [emailNotifications]);

  useEffect(() => {
    localStorage.setItem('settings_researchCompleteNotifications', JSON.stringify(researchCompleteNotifications));
  }, [researchCompleteNotifications]);

  useEffect(() => {
    localStorage.setItem('settings_weeklySummary', JSON.stringify(weeklySummary));
  }, [weeklySummary]);

  // Check authentication status on mount
  useEffect(() => {
    const authStatus = localStorage.getItem('isAuthenticated') === 'true';
    
    if (!authStatus) {
      navigate('/login');
    }
  }, [navigate]);

  const handleSaveProfile = () => {
    localStorage.setItem('userName', userName);
    localStorage.setItem('userEmail', userEmail);
    // Show success message (could add toast notification here)
    alert('Profile updated successfully!');
  };

  const handleUpdatePassword = () => {
    // In a real app, this would call an API
    alert('Password update functionality would be implemented here');
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    navigate('/login');
  };

  const handleClearCache = () => {
    if (confirm('Are you sure you want to clear the cache? This will remove temporary data but keep your research history.')) {
      // Clear any cached data (in a real app this would clear browser cache, API cache, etc.)
      localStorage.removeItem('savedReportData');
      alert('Cache cleared successfully!');
    }
  };

  const handleExportData = () => {
    const exportData = {
      userName: localStorage.getItem('userName'),
      userEmail: localStorage.getItem('userEmail'),
      settings: {
        darkMode: localStorage.getItem('settings_darkMode'),
        notifications: localStorage.getItem('settings_notifications'),
        autoSave: localStorage.getItem('settings_autoSave'),
        language: localStorage.getItem('settings_language')
      },
      searchHistory: localStorage.getItem('searchHistory'),
      exportDate: new Date().toISOString()
    };

    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `ai-research-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDeleteAllData = () => {
    if (confirm('Are you sure you want to delete ALL data? This includes your research history, settings, and profile. This action cannot be undone!')) {
      if (confirm('This is your final warning. All data will be permanently deleted. Are you absolutely sure?')) {
        localStorage.clear();
        alert('All data has been deleted. You will be logged out.');
        navigate('/login');
      }
    }
  };

  const handleDownloadMyData = () => {
    // This is the same as export data
    handleExportData();
  };

  const handleDeleteAccount = () => {
    if (confirm('Are you sure you want to delete your account? This will permanently delete all your data and cannot be undone!')) {
      // In a real app, this would call an API to delete the account
      localStorage.clear();
      alert('Account deletion would be processed. You will be logged out.');
      navigate('/login');
    }
  };

  const settingsTabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'account', label: 'Account', icon: User },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'data', label: 'Data & Storage', icon: Database },
    { id: 'help', label: 'Help & Support', icon: HelpCircle },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return (
          <div className="space-y-6">
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">Appearance</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-medium">Dark Mode</h4>
                    <p className="text-gray-400 text-sm">Use dark theme across the application</p>
                  </div>
                  <button
                    onClick={() => setIsDarkMode(!isDarkMode)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      isDarkMode ? 'bg-cyan-600' : 'bg-gray-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        isDarkMode ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-medium">Language</h4>
                    <p className="text-gray-400 text-sm">Choose your preferred language</p>
                  </div>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
                  >
                    <option value="en">English</option>
                    <option value="es">Spanish</option>
                    <option value="fr">French</option>
                    <option value="de">German</option>
                    <option value="zh">Chinese</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">Behavior</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-medium">Auto-save</h4>
                    <p className="text-gray-400 text-sm">Automatically save your research progress</p>
                  </div>
                  <button
                    onClick={() => setAutoSave(!autoSave)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      autoSave ? 'bg-cyan-600' : 'bg-gray-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        autoSave ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'account':
        return (
          <div className="space-y-6">
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">Profile Information</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                  <input
                    type="email"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    className="block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
                  />
                </div>
                <button 
                  onClick={handleSaveProfile}
                  className="px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all duration-300"
                >
                  Save Changes
                </button>
              </div>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">Password</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Current Password</label>
                  <input
                    type="password"
                    className="block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">New Password</label>
                  <input
                    type="password"
                    className="block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Confirm New Password</label>
                  <input
                    type="password"
                    className="block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
                  />
                </div>
                <button 
                  onClick={handleUpdatePassword}
                  className="px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all duration-300"
                >
                  Update Password
                </button>
              </div>
            </div>
          </div>
        );

      case 'privacy':
        return (
          <div className="space-y-6">
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">Privacy Settings</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-medium">Profile Visibility</h4>
                    <p className="text-gray-400 text-sm">Make your profile visible to other users</p>
                  </div>
                  <button
                    onClick={() => setProfileVisibility(!profileVisibility)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      profileVisibility ? 'bg-cyan-600' : 'bg-gray-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        profileVisibility ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-medium">Share Research History</h4>
                    <p className="text-gray-400 text-sm">Allow others to see your research history</p>
                  </div>
                  <button
                    onClick={() => setShareResearchHistory(!shareResearchHistory)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      shareResearchHistory ? 'bg-cyan-600' : 'bg-gray-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        shareResearchHistory ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-medium">Analytics</h4>
                    <p className="text-gray-400 text-sm">Help us improve by sharing usage data</p>
                  </div>
                  <button
                    onClick={() => setAnalytics(!analytics)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      analytics ? 'bg-cyan-600' : 'bg-gray-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        analytics ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">Data Management</h3>
              <div className="flex flex-col">
                <button
                  onClick={handleDownloadMyData}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 transform hover:scale-105 font-medium"
                  style={{ marginBottom: '24px' }}
                >
                  Download My Data
                </button>
                <button
                  onClick={handleDeleteAccount}
                  className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:from-red-700 hover:to-red-800 transition-all duration-300 transform hover:scale-105 font-medium"
                >
                  Delete My Account
                </button>
              </div>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="space-y-6">
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">Notification Preferences</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-medium">Email Notifications</h4>
                    <p className="text-gray-400 text-sm">Receive email updates about your research</p>
                  </div>
                  <button
                    onClick={() => setEmailNotifications(!emailNotifications)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      emailNotifications ? 'bg-cyan-600' : 'bg-gray-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        emailNotifications ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-medium">Research Complete</h4>
                    <p className="text-gray-400 text-sm">Get notified when research is complete</p>
                  </div>
                  <button
                    onClick={() => setResearchCompleteNotifications(!researchCompleteNotifications)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      researchCompleteNotifications ? 'bg-cyan-600' : 'bg-gray-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        researchCompleteNotifications ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-medium">Weekly Summary</h4>
                    <p className="text-gray-400 text-sm">Receive weekly research summary</p>
                  </div>
                  <button
                    onClick={() => setWeeklySummary(!weeklySummary)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      weeklySummary ? 'bg-cyan-600' : 'bg-gray-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        weeklySummary ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'data':
        return (
          <div className="space-y-6">
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">Storage Usage</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-300">Research History</span>
                    <span className="text-cyan-400">2.3 MB</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-cyan-500 h-2 rounded-full" style={{ width: '23%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-300">Cache</span>
                    <span className="text-cyan-400">156 MB</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-cyan-500 h-2 rounded-full" style={{ width: '78%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-300">Total Used</span>
                    <span className="text-cyan-400">158.3 MB / 1 GB</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-cyan-500 h-2 rounded-full" style={{ width: '15.8%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">Data Management</h3>
              <div className="space-y-4">
                <button 
                  onClick={handleClearCache}
                  className="w-full px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors text-left"
                >
                  Clear Cache
                </button>
                <button 
                  onClick={handleExportData}
                  className="w-full px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors text-left"
                >
                  Export All Data
                </button>
                <button 
                  onClick={handleDeleteAllData}
                  className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors text-left"
                >
                  Delete All Data
                </button>
              </div>
            </div>
          </div>
        );

      case 'help':
        return (
          <div className="space-y-6">
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">Help & Support</h3>
              <div className="space-y-4">
                <div className="p-4 bg-gray-700 rounded-lg border border-gray-600">
                  <h4 className="text-white font-medium mb-2">Getting Started</h4>
                  <p className="text-gray-300 text-sm mb-3">Learn how to use AI Research Agent effectively</p>
                  <button className="text-cyan-400 hover:text-cyan-300 text-sm">View Guide →</button>
                </div>
                <div className="p-4 bg-gray-700 rounded-lg border border-gray-600">
                  <h4 className="text-white font-medium mb-2">FAQ</h4>
                  <p className="text-gray-300 text-sm mb-3">Find answers to common questions</p>
                  <button className="text-cyan-400 hover:text-cyan-300 text-sm">View FAQ →</button>
                </div>
                <div className="p-4 bg-gray-700 rounded-lg border border-gray-600">
                  <h4 className="text-white font-medium mb-2">Contact Support</h4>
                  <p className="text-gray-300 text-sm mb-3">Get help from our support team</p>
                  <button className="text-cyan-400 hover:text-cyan-300 text-sm">Contact Us →</button>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">About</h3>
              <div className="space-y-2 text-gray-300">
                <p>AI Research Agent Version 1.0.0</p>
                <p>© 2026 AI Research Agent. All rights reserved.</p>
                <div className="flex gap-4 text-sm">
                  <button className="text-cyan-400 hover:text-cyan-300">Terms of Service</button>
                  <button className="text-cyan-400 hover:text-cyan-300">Privacy Policy</button>
                  <button className="text-cyan-400 hover:text-cyan-300">Licenses</button>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <main className="p-6">
        {/* Header */}
        <div className="mb-6">
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Brain className="w-8 h-8 text-cyan-400" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-900"></div>
                </div>
                <h1 className="text-2xl font-bold text-white">Settings</h1>
              </div>

              <div className="flex items-center gap-3">
                <button className="p-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors">
                  <Bell className="w-5 h-5" />
                </button>
                <div className="w-8 h-8 bg-gradient-to-r from-gray-600 to-gray-400 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Settings Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Settings Tabs */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800 p-4 rounded-xl border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">Settings</h3>
              <nav className="space-y-2">
                {settingsTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left ${
                      activeTab === tab.id
                        ? 'bg-cyan-600 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                    <ChevronRight className="w-4 h-4 ml-auto" />
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Settings Content */}
          <div className="lg:col-span-3">
            {renderTabContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default SettingsPage;
