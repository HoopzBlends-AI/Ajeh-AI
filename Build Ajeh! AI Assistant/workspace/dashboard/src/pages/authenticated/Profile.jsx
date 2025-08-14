import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

const Profile = () => {
  const { currentUser, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    bio: currentUser?.bio || '',
    theme: currentUser?.theme || 'default',
    notifications: currentUser?.notifications !== false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ type: '', text: '' });
    
    try {
      const result = await updateProfile(formData);
      if (result.success) {
        setMessage({ type: 'success', text: 'Profile updated successfully!' });
        setIsEditing(false);
      } else {
        setMessage({ type: 'error', text: result.error || 'Failed to update profile. Please try again.' });
      }
    } catch (err) {
      console.error('Error updating profile:', err);
      setMessage({ type: 'error', text: 'An unexpected error occurred.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: currentUser?.name || '',
      email: currentUser?.email || '',
      bio: currentUser?.bio || '',
      theme: currentUser?.theme || 'default',
      notifications: currentUser?.notifications !== false
    });
    setIsEditing(false);
    setMessage({ type: '', text: '' });
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="hologram-title text-3xl mb-6">Your Profile</h1>
      
      {message.text && (
        <motion.div
          className={`mb-6 p-4 rounded-md ${
            message.type === 'success' 
              ? 'bg-green-500 bg-opacity-20 border border-green-500 text-green-300' 
              : 'bg-red-500 bg-opacity-20 border border-red-500 text-red-300'
          }`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {message.text}
        </motion.div>
      )}
      
      <div className="hologram-panel p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center mb-8">
          <div className="flex-shrink-0 mb-4 md:mb-0 md:mr-6">
            <div className="relative">
              <motion.div 
                className="w-24 h-24 rounded-full overflow-hidden border-2 border-ajeh-primary"
                whileHover={{ scale: 1.05 }}
                animate={{ 
                  boxShadow: ['0 0 10px rgba(0, 170, 255, 0.5)', '0 0 20px rgba(0, 170, 255, 0.7)', '0 0 10px rgba(0, 170, 255, 0.5)'] 
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <img 
                  src={currentUser?.avatar || `https://ui-avatars.com/api/?name=${currentUser?.name || 'User'}&background=0D8ABC&color=fff&size=200`} 
                  alt={currentUser?.name || 'User'} 
                  className="w-full h-full object-cover"
                />
              </motion.div>
              
              {isEditing && (
                <button 
                  className="absolute bottom-0 right-0 bg-ajeh-primary hover:bg-ajeh-accent text-ajeh-dark rounded-full p-1.5 border border-ajeh-light"
                  title="Change profile picture"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                  </svg>
                </button>
              )}
            </div>
          </div>
          
          <div className="flex-1">
            <h2 className="text-xl font-orbitron text-ajeh-primary font-bold">{currentUser?.name}</h2>
            <p className="text-ajeh-light opacity-70">{currentUser?.email}</p>
            <p className="mt-2 text-ajeh-accent">{currentUser?.bio || "No bio information provided"}</p>
          </div>
          
          {!isEditing && (
            <motion.button
              className="hologram-button mt-4 md:mt-0"
              whileHover={{ scale: 1.05 }}
              onClick={() => setIsEditing(true)}
            >
              Edit Profile
            </motion.button>
          )}
        </div>
        
        {isEditing ? (
          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              <div>
                <label className="block text-ajeh-light mb-2 text-sm">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="hologram-input w-full"
                  disabled={isLoading}
                />
              </div>
              
              <div>
                <label className="block text-ajeh-light mb-2 text-sm">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="hologram-input w-full"
                  disabled={true} // Usually email changes require verification
                />
                <p className="text-xs mt-1 text-ajeh-light opacity-50">
                  Email changes are not supported in the demo
                </p>
              </div>
              
              <div>
                <label className="block text-ajeh-light mb-2 text-sm">Bio</label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  className="hologram-input w-full h-24"
                  placeholder="Tell us about yourself..."
                  disabled={isLoading}
                />
              </div>
              
              <div>
                <label className="block text-ajeh-light mb-2 text-sm">Interface Theme</label>
                <select
                  name="theme"
                  value={formData.theme}
                  onChange={handleChange}
                  className="hologram-input w-full"
                  disabled={isLoading}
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
                  id="notifications"
                  name="notifications"
                  checked={formData.notifications}
                  onChange={handleChange}
                  className="mr-2 h-4 w-4"
                  disabled={isLoading}
                />
                <label htmlFor="notifications" className="text-ajeh-light">
                  Enable notifications
                </label>
              </div>
              
              <div className="flex space-x-4 pt-4">
                <button
                  type="submit"
                  className={`hologram-button ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="w-4 h-4 border-2 border-t-transparent border-ajeh-light rounded-full animate-spin mr-2"></div>
                      Saving...
                    </div>
                  ) : (
                    'Save Changes'
                  )}
                </button>
                
                <button
                  type="button"
                  className="hologram-button bg-transparent hover:bg-hologram-200"
                  onClick={handleCancel}
                  disabled={isLoading}
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        ) : (
          <div className="space-y-6">
            <div>
              <h3 className="text-ajeh-primary font-bold mb-2">Account Information</h3>
              <div className="hologram-card">
                <div className="flex justify-between mb-2">
                  <span className="text-ajeh-light opacity-70">Member since</span>
                  <span>August 2025</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-ajeh-light opacity-70">Last login</span>
                  <span>Today</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ajeh-light opacity-70">Account type</span>
                  <span className="text-ajeh-accent">Premium</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-ajeh-primary font-bold mb-2">Preferences</h3>
              <div className="hologram-card">
                <div className="flex justify-between mb-2">
                  <span className="text-ajeh-light opacity-70">Interface Theme</span>
                  <span>{currentUser?.theme || 'Default Holographic'}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-ajeh-light opacity-70">Notifications</span>
                  <span>{currentUser?.notifications !== false ? 'Enabled' : 'Disabled'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ajeh-light opacity-70">Language</span>
                  <span>English</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;