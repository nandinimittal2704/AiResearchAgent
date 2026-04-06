import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Award, FileText, TrendingUp, Edit3, Save, X, Loader2 } from 'lucide-react';
import '../styles/professional-dark-theme.css';

const ProfilePage: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // User data state
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    preferences: {
      theme: 'dark',
      defaultReportLength: 'medium',
      emailNotifications: true
    },
    stats: {
      totalSearches: 0,
      totalReportsGenerated: 0,
      totalWordsGenerated: 0,
      lastActivity: new Date()
    },
    isActive: true,
    emailVerified: false,
    createdAt: new Date(),
    updatedAt: new Date()
  });

  // Form state for editing
  const [editForm, setEditForm] = useState({
    name: '',
    preferences: {
      theme: 'dark' as 'light' | 'dark' | 'auto',
      defaultReportLength: 'short' as 'short' | 'medium' | 'long',
      emailNotifications: true
    }
  });

  // Fetch user profile data
  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        setError('No authentication token found');
        setIsLoading(false);
        return;
      }

      const response = await fetch('http://localhost:5000/api/auth/profile', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch profile');
      }

      setUserData(data.user);
      setEditForm({
        name: data.user.name,
        preferences: data.user.preferences
      });

      setIsLoading(false);
    } catch (error: any) {
      console.error('Profile fetch error:', error);
      setError(error.message || 'Failed to load profile');
      setIsLoading(false);
    }
  };

  const handleSaveProfile = async () => {
    try {
      setIsSaving(true);
      setError('');
      setSuccess('');

      const token = localStorage.getItem('authToken');
      if (!token) {
        setError('No authentication token found');
        return;
      }

      const response = await fetch('http://localhost:5000/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editForm)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update profile');
      }

      // Update local data
      setUserData(prev => ({
        ...prev,
        ...data.user
      }));

      // Update localStorage
      localStorage.setItem('userName', data.user.name);
      const existingUserData = JSON.parse(localStorage.getItem('userData') || '{}');
      localStorage.setItem('userData', JSON.stringify({ ...existingUserData, ...data.user }));

      setSuccess('Profile updated successfully!');
      setIsEditing(false);
      setIsSaving(false);

      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);

    } catch (error: any) {
      console.error('Profile update error:', error);
      setError(error.message || 'Failed to update profile');
      setIsSaving(false);
    }
  };

  const handleCancelEdit = () => {
    // Reset form to current user data
    setEditForm({
      name: userData.name,
      preferences: userData.preferences
    });
    setIsEditing(false);
    setError('');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-cyan-400 animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <main className="p-6">
        {/* Profile Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Header */}
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-xl">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    {userData.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">{userData.name}</h2>
                    <p className="text-cyan-400">{userData.email}</p>
                    <p className="text-gray-400 text-sm mt-1">
                      Member since {new Date(userData.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {!isEditing ? (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg transition-colors"
                    >
                      <Edit3 className="w-4 h-4" />
                      Edit Profile
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={handleSaveProfile}
                        disabled={isSaving}
                        className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSaving ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Saving...
                          </>
                        ) : (
                          <>
                            <Save className="w-4 h-4" />
                            Save
                          </>
                        )}
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        disabled={isSaving}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <X className="w-4 h-4" />
                        Cancel
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Success/Error Messages */}
              {error && (
                <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg">
                  <p className="text-red-400 text-sm font-medium">{error}</p>
                </div>
              )}
              {success && (
                <div className="mb-4 p-3 bg-green-500/20 border border-green-500/50 rounded-lg">
                  <p className="text-green-400 text-sm font-medium">{success}</p>
                </div>
              )}

              {/* Profile Form */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                  <input
                    type="text"
                    value={isEditing ? editForm.name : userData.name}
                    onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                    disabled={!isEditing}
                    className="block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                  <input
                    type="email"
                    value={userData.email}
                    disabled
                    className="block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white opacity-50 cursor-not-allowed"
                  />
                  <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Theme</label>
                  <select
                    value={isEditing ? editForm.preferences.theme : userData.preferences.theme}
                    onChange={(e) => setEditForm(prev => ({
                      ...prev,
                      preferences: { ...prev.preferences, theme: e.target.value as 'light' | 'dark' | 'auto' }
                    }))}
                    disabled={!isEditing}
                    className="block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                    <option value="auto">Auto</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Default Report Length</label>
                  <select
                    value={isEditing ? editForm.preferences.defaultReportLength : userData.preferences.defaultReportLength}
                    onChange={(e) => setEditForm(prev => ({
                      ...prev,
                      preferences: { ...prev.preferences, defaultReportLength: e.target.value as 'short' | 'medium' | 'long' }
                    }))}
                    disabled={!isEditing}
                    className="block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <option value="short">Short</option>
                    <option value="medium">Medium</option>
                    <option value="long">Long</option>
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={isEditing ? editForm.preferences.emailNotifications : userData.preferences.emailNotifications}
                    onChange={(e) => setEditForm(prev => ({
                      ...prev,
                      preferences: { ...prev.preferences, emailNotifications: e.target.checked }
                    }))}
                    disabled={!isEditing}
                    className="h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-600 rounded bg-gray-700"
                  />
                  <span className="ml-2 text-sm text-gray-300">Receive email notifications</span>
                </label>
              </div>
            </div>

            {/* Account Statistics */}
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-xl">
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-cyan-400" />
                Account Statistics
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-cyan-400">{userData.stats.totalSearches}</div>
                  <p className="text-gray-300 text-sm">Total Searches</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">{userData.stats.totalReportsGenerated}</div>
                  <p className="text-gray-300 text-sm">Reports Generated</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-400">{userData.stats.totalWordsGenerated}</div>
                  <p className="text-gray-300 text-sm">Words Generated</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400">
                    {Math.floor((new Date().getTime() - new Date(userData.createdAt).getTime()) / (1000 * 60 * 60 * 24))}
                  </div>
                  <p className="text-gray-300 text-sm">Days Active</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400">
                    {userData.preferences.theme.charAt(0).toUpperCase() + userData.preferences.theme.slice(1)}
                  </div>
                  <p className="text-gray-300 text-sm">Current Theme</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-400">
                    {new Date(userData.stats.lastActivity).toLocaleDateString()}
                  </div>
                  <p className="text-gray-300 text-sm">Last Activity</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Account Status */}
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-xl">
              <h3 className="text-lg font-semibold text-white mb-4">Account Status</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Status</span>
                  <span className="text-green-400 flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    {userData.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Member Since</span>
                  <span className="text-cyan-400">{new Date(userData.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Email Verified</span>
                  <span className={userData.emailVerified ? 'text-green-400' : 'text-yellow-400'}>
                    {userData.emailVerified ? 'Verified' : 'Pending'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Last Updated</span>
                  <span className="text-purple-400">{new Date(userData.updatedAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-xl">
              <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Link
                  to="/dashboard"
                  className="block w-full px-4 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-lg hover:from-cyan-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 text-center font-medium"
                >
                  Start New Research
                </Link>
                <Link
                  to="/history"
                  className="block w-full px-4 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors text-center"
                >
                  View History
                </Link>
                <Link
                  to="/settings"
                  className="block w-full px-4 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors text-center"
                >
                  Settings
                </Link>
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-xl">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-400" />
                Achievements
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-gray-700 rounded-lg">
                  <Award className="w-5 h-5 text-yellow-400" />
                  <div>
                    <p className="text-white text-sm font-medium">Research Pioneer</p>
                    <p className="text-gray-400 text-xs">Completed 50 researches</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-700 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-green-400" />
                  <div>
                    <p className="text-white text-sm font-medium">Speed Demon</p>
                    <p className="text-gray-400 text-xs">Fastest response time</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-700 rounded-lg opacity-50">
                  <FileText className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-gray-300 text-sm font-medium">Knowledge Seeker</p>
                    <p className="text-gray-500 text-xs">1000+ queries (coming soon)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProfilePage;
