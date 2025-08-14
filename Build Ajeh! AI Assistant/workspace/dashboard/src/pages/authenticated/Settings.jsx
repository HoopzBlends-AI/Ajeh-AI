import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

const Settings = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('general');
  const [generalSettings, setGeneralSettings] = useState({
    language: 'english',
    timezone: 'UTC-8',
    theme: currentUser?.theme || 'default',
    animations: true
  });
  const [notificationSettings, setNotificationSettings] = useState({
    emailAlerts: true,
    voiceResponses: true,
    soundEffects: true,
    desktopNotifications: true,
    updates: true
  });
  const [privacySettings, setPrivacySettings] = useState({
    shareUsageData: false,
    voiceRecording: true,
    dataCollection: false,
    locationServices: false
  });
  const [accessibilitySettings, setAccessibilitySettings] = useState({
    highContrast: false,
    largeText: false,
    reducedMotion: false,
    screenReader: false
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleGeneralChange = (e) => {
    const { name, value, type, checked } = e.target;
    setGeneralSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleNotificationChange = (e) => {
    const { name, checked } = e.target;
    setNotificationSettings(prev => ({
      ...prev,
      [name]: checked
    }));
  };

  const handlePrivacyChange = (e) => {
    const { name, checked } = e.target;
    setPrivacySettings(prev => ({
      ...prev,
      [name]: checked
    }));
  };

  const handleAccessibilityChange = (e) => {
    const { name, checked } = e.target;
    setAccessibilitySettings(prev => ({
      ...prev,
      [name]: checked
    }));
  };

  const handleSave = () => {
    // Here we would normally save to a database
    // For demo purposes, just show a success message
    setMessage({ 
      type: 'success', 
      text: 'Settings saved successfully!' 
    });
    
    setTimeout(() => {
      setMessage({ type: '', text: '' });
    }, 3000);
  };

  const tabs = [
    { id: 'general', label: 'General', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
      </svg>
    )},
    { id: 'notifications', label: 'Notifications', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
      </svg>
    )},
    { id: 'privacy', label: 'Privacy', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
      </svg>
    )},
    { id: 'accessibility', label: 'Accessibility', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm0-2a6 6 0 110-12 6 6 0 010 12zm-1-5a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1z" clipRule="evenodd" />
      </svg>
    )}
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="hologram-title text-3xl mb-6">Settings</h1>
      
      {message.text && (
        <motion.div
          className={`mb-6 p-4 rounded-md ${
            message.type === 'success' 
              ? 'bg-green-500 bg-opacity-20 border border-green-500 text-green-300' 
              : 'bg-red-500 bg-opacity-20 border border-red-500 text-red-300'
          }`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
        >
          {message.text}
        </motion.div>
      )}
      
      <div className="hologram-panel">
        <div className="flex flex-wrap border-b border-hologram-300">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`flex items-center px-4 py-3 border-b-2 -mb-px transition-colors duration-200 ${
                activeTab === tab.id 
                  ? 'border-ajeh-primary text-ajeh-primary' 
                  : 'border-transparent text-ajeh-light hover:text-ajeh-primary'
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
        
        <div className="p-6">
          {/* General Settings */}
          {activeTab === 'general' && (
            <div className="space-y-6">
              <h2 className="text-xl font-orbitron text-ajeh-primary">General Settings</h2>
              
              <div>
                <label className="block text-ajeh-light mb-2 text-sm">Language</label>
                <select
                  name="language"
                  value={generalSettings.language}
                  onChange={handleGeneralChange}
                  className="hologram-input w-full md:w-1/2"
                >
                  <option value="english">English</option>
                  <option value="spanish">Spanish</option>
                  <option value="french">French</option>
                  <option value="german">German</option>
                  <option value="japanese">Japanese</option>
                </select>
              </div>
              
              <div>
                <label className="block text-ajeh-light mb-2 text-sm">Timezone</label>
                <select
                  name="timezone"
                  value={generalSettings.timezone}
                  onChange={handleGeneralChange}
                  className="hologram-input w-full md:w-1/2"
                >
                  <option value="UTC-12">UTC-12: Baker Island</option>
                  <option value="UTC-11">UTC-11: American Samoa</option>
                  <option value="UTC-10">UTC-10: Hawaii</option>
                  <option value="UTC-9">UTC-9: Alaska</option>
                  <option value="UTC-8">UTC-8: Pacific Time (US & Canada)</option>
                  <option value="UTC-7">UTC-7: Mountain Time (US & Canada)</option>
                  <option value="UTC-6">UTC-6: Central Time (US & Canada)</option>
                  <option value="UTC-5">UTC-5: Eastern Time (US & Canada)</option>
                  <option value="UTC+0">UTC+0: London, Lisbon</option>
                  <option value="UTC+1">UTC+1: Berlin, Paris, Rome</option>
                  <option value="UTC+8">UTC+8: Beijing, Hong Kong</option>
                </select>
              </div>
              
              <div>
                <label className="block text-ajeh-light mb-2 text-sm">Interface Theme</label>
                <select
                  name="theme"
                  value={generalSettings.theme}
                  onChange={handleGeneralChange}
                  className="hologram-input w-full md:w-1/2"
                >
                  <option value="default">Default Holographic</option>
                  <option value="blue">Ocean Blue</option>
                  <option value="purple">Cosmic Purple</option>
                  <option value="green">Emerald Green</option>
                </select>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="animations"
                  name="animations"
                  checked={generalSettings.animations}
                  onChange={handleGeneralChange}
                  className="mr-2 h-4 w-4"
                />
                <label htmlFor="animations" className="text-ajeh-light">
                  Enable interface animations
                </label>
              </div>
            </div>
          )}
          
          {/* Notification Settings */}
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <h2 className="text-xl font-orbitron text-ajeh-primary">Notification Settings</h2>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="emailAlerts"
                    name="emailAlerts"
                    checked={notificationSettings.emailAlerts}
                    onChange={handleNotificationChange}
                    className="mr-2 h-4 w-4"
                  />
                  <label htmlFor="emailAlerts" className="text-ajeh-light">
                    Email notifications
                  </label>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="voiceResponses"
                    name="voiceResponses"
                    checked={notificationSettings.voiceResponses}
                    onChange={handleNotificationChange}
                    className="mr-2 h-4 w-4"
                  />
                  <label htmlFor="voiceResponses" className="text-ajeh-light">
                    Voice responses
                  </label>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="soundEffects"
                    name="soundEffects"
                    checked={notificationSettings.soundEffects}
                    onChange={handleNotificationChange}
                    className="mr-2 h-4 w-4"
                  />
                  <label htmlFor="soundEffects" className="text-ajeh-light">
                    Sound effects
                  </label>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="desktopNotifications"
                    name="desktopNotifications"
                    checked={notificationSettings.desktopNotifications}
                    onChange={handleNotificationChange}
                    className="mr-2 h-4 w-4"
                  />
                  <label htmlFor="desktopNotifications" className="text-ajeh-light">
                    Desktop notifications
                  </label>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="updates"
                    name="updates"
                    checked={notificationSettings.updates}
                    onChange={handleNotificationChange}
                    className="mr-2 h-4 w-4"
                  />
                  <label htmlFor="updates" className="text-ajeh-light">
                    Software updates
                  </label>
                </div>
              </div>
            </div>
          )}
          
          {/* Privacy Settings */}
          {activeTab === 'privacy' && (
            <div className="space-y-6">
              <h2 className="text-xl font-orbitron text-ajeh-primary">Privacy Settings</h2>
              
              <div className="space-y-4">
                <div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="shareUsageData"
                      name="shareUsageData"
                      checked={privacySettings.shareUsageData}
                      onChange={handlePrivacyChange}
                      className="mr-2 h-4 w-4"
                    />
                    <label htmlFor="shareUsageData" className="text-ajeh-light">
                      Share usage data
                    </label>
                  </div>
                  <p className="text-xs text-ajeh-light opacity-50 mt-1 ml-6">
                    Help improve Ajeh! by sharing anonymous usage statistics
                  </p>
                </div>
                
                <div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="voiceRecording"
                      name="voiceRecording"
                      checked={privacySettings.voiceRecording}
                      onChange={handlePrivacyChange}
                      className="mr-2 h-4 w-4"
                    />
                    <label htmlFor="voiceRecording" className="text-ajeh-light">
                      Enable voice recordings
                    </label>
                  </div>
                  <p className="text-xs text-ajeh-light opacity-50 mt-1 ml-6">
                    Required for voice command functionality
                  </p>
                </div>
                
                <div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="dataCollection"
                      name="dataCollection"
                      checked={privacySettings.dataCollection}
                      onChange={handlePrivacyChange}
                      className="mr-2 h-4 w-4"
                    />
                    <label htmlFor="dataCollection" className="text-ajeh-light">
                      Advanced data collection
                    </label>
                  </div>
                  <p className="text-xs text-ajeh-light opacity-50 mt-1 ml-6">
                    Allow Ajeh! to learn from your behavior for personalized assistance
                  </p>
                </div>
                
                <div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="locationServices"
                      name="locationServices"
                      checked={privacySettings.locationServices}
                      onChange={handlePrivacyChange}
                      className="mr-2 h-4 w-4"
                    />
                    <label htmlFor="locationServices" className="text-ajeh-light">
                      Enable location services
                    </label>
                  </div>
                  <p className="text-xs text-ajeh-light opacity-50 mt-1 ml-6">
                    Allow Ajeh! to access your location for location-based features
                  </p>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-hologram-200">
                <button className="text-ajeh-primary hover:text-ajeh-accent underline text-sm">
                  Delete All Data
                </button>
              </div>
            </div>
          )}
          
          {/* Accessibility Settings */}
          {activeTab === 'accessibility' && (
            <div className="space-y-6">
              <h2 className="text-xl font-orbitron text-ajeh-primary">Accessibility Settings</h2>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="highContrast"
                    name="highContrast"
                    checked={accessibilitySettings.highContrast}
                    onChange={handleAccessibilityChange}
                    className="mr-2 h-4 w-4"
                  />
                  <label htmlFor="highContrast" className="text-ajeh-light">
                    High contrast mode
                  </label>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="largeText"
                    name="largeText"
                    checked={accessibilitySettings.largeText}
                    onChange={handleAccessibilityChange}
                    className="mr-2 h-4 w-4"
                  />
                  <label htmlFor="largeText" className="text-ajeh-light">
                    Larger text
                  </label>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="reducedMotion"
                    name="reducedMotion"
                    checked={accessibilitySettings.reducedMotion}
                    onChange={handleAccessibilityChange}
                    className="mr-2 h-4 w-4"
                  />
                  <label htmlFor="reducedMotion" className="text-ajeh-light">
                    Reduced motion
                  </label>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="screenReader"
                    name="screenReader"
                    checked={accessibilitySettings.screenReader}
                    onChange={handleAccessibilityChange}
                    className="mr-2 h-4 w-4"
                  />
                  <label htmlFor="screenReader" className="text-ajeh-light">
                    Screen reader optimization
                  </label>
                </div>
              </div>
            </div>
          )}
          
          {/* Save Button */}
          <div className="mt-8 pt-4 border-t border-hologram-300">
            <button
              onClick={handleSave}
              className="hologram-button px-6"
            >
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;