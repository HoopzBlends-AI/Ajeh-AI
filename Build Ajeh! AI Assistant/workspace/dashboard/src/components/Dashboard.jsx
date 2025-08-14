import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

// Import charts
import LineChart from './charts/LineChart';
import AreaChart from './charts/AreaChart';
import BarChart from './charts/BarChart';
import PieChart from './charts/PieChart';
import RadarChart from './charts/RadarChart';
import StatsCard from './StatsCard';

const Dashboard = ({ user }) => {
  const { currentUser } = useAuth();
  const [activeTimeframe, setActiveTimeframe] = useState('week');
  const [selectedModule, setSelectedModule] = useState(null);

  // Greeting based on time of day
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div>
      {/* Header with greeting */}
      <motion.div
        className="mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-orbitron text-ajeh-primary">
          {getGreeting()}, <span className="text-ajeh-accent">{currentUser?.name || 'User'}</span>
        </h1>
        <p className="text-ajeh-light opacity-70">Welcome to your holographic interface</p>
      </motion.div>

      {/* Time filter */}
      <motion.div 
        className="mb-6 flex space-x-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        {['day', 'week', 'month', 'year'].map((timeframe) => (
          <button
            key={timeframe}
            onClick={() => setActiveTimeframe(timeframe)}
            className={`px-4 py-2 rounded-full border ${
              activeTimeframe === timeframe
                ? 'bg-ajeh-primary bg-opacity-20 border-ajeh-primary text-ajeh-primary'
                : 'border-hologram-300 hover:border-ajeh-primary'
            }`}
          >
            {timeframe.charAt(0).toUpperCase() + timeframe.slice(1)}
          </button>
        ))}
      </motion.div>

      {/* Stats overview */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <StatsCard 
          title="System Status" 
          value="Optimal" 
          change="+5%" 
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          } 
          iconColor="text-green-400"
          trend="up"
        />
        
        <StatsCard 
          title="Response Time" 
          value="42ms" 
          change="-12ms" 
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          } 
          iconColor="text-ajeh-primary"
          trend="down"
        />
        
        <StatsCard 
          title="Interactions" 
          value="256" 
          change="+24%" 
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
          } 
          iconColor="text-purple-400"
          trend="up"
        />
        
        <StatsCard 
          title="Processing Power" 
          value="78%" 
          change="-2%" 
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
          } 
          iconColor="text-yellow-400"
          trend="down"
        />
      </motion.div>

      {/* Main charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <motion.div 
          className="lg:col-span-2 hologram-panel"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <div className="p-4 border-b border-hologram-300 flex justify-between items-center">
            <h3 className="font-orbitron text-ajeh-primary">Performance Metrics</h3>
            <div className="flex space-x-2">
              <button className="p-1 hover:text-ajeh-accent">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd" />
                </svg>
              </button>
              <button className="p-1 hover:text-ajeh-accent">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="p-4 h-72">
            <LineChart />
          </div>
        </motion.div>
        
        <motion.div 
          className="hologram-panel"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <div className="p-4 border-b border-hologram-300 flex justify-between items-center">
            <h3 className="font-orbitron text-ajeh-primary">Task Distribution</h3>
            <button className="p-1 hover:text-ajeh-accent">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
              </svg>
            </button>
          </div>
          <div className="p-4 h-72">
            <PieChart />
          </div>
        </motion.div>
      </div>

      {/* Secondary charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <motion.div 
          className="hologram-panel"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <div className="p-4 border-b border-hologram-300 flex justify-between items-center">
            <h3 className="font-orbitron text-ajeh-primary">Resource Usage</h3>
            <button className="p-1 hover:text-ajeh-accent">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
              </svg>
            </button>
          </div>
          <div className="p-4 h-72">
            <BarChart />
          </div>
        </motion.div>
        
        <motion.div 
          className="hologram-panel"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <div className="p-4 border-b border-hologram-300 flex justify-between items-center">
            <h3 className="font-orbitron text-ajeh-primary">Capability Overview</h3>
            <button className="p-1 hover:text-ajeh-accent">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
              </svg>
            </button>
          </div>
          <div className="p-4 h-72">
            <RadarChart />
          </div>
        </motion.div>
      </div>

      {/* Activity log */}
      <motion.div 
        className="hologram-panel"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <div className="p-4 border-b border-hologram-300 flex justify-between items-center">
          <h3 className="font-orbitron text-ajeh-primary">Activity Log</h3>
          <button className="px-3 py-1 text-sm border border-ajeh-primary text-ajeh-primary rounded hover:bg-ajeh-primary hover:bg-opacity-20">
            View All
          </button>
        </div>
        <div className="p-4">
          <div className="space-y-4">
            {[
              { 
                id: 1,
                icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 8a6 6 0 01-7.743 5.743L10 14l-1 1-1 1H6v-1l1-1 1-1-1.243-1.243A6 6 0 1118 8zm-6-4a1 1 0 100 2 2 2 0 012 2 1 1 0 102 0 4 4 0 00-4-4z" clipRule="evenodd" /></svg>,
                title: "Security Scan Completed",
                description: "System security scan completed with no issues detected",
                time: "Just now",
                iconBg: "bg-green-400"
              },
              { 
                id: 2,
                icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" /></svg>,
                title: "System Update Available",
                description: "Version 1.0.1 is ready to install",
                time: "10 minutes ago",
                iconBg: "bg-ajeh-primary"
              },
              { 
                id: 3,
                icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z" /><path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" /></svg>,
                title: "New Login Detected",
                description: "New login from Chrome on Windows 11",
                time: "1 hour ago",
                iconBg: "bg-yellow-400"
              },
              { 
                id: 4,
                icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M8.707 7.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l2-2a1 1 0 00-1.414-1.414L11 7.586V3a1 1 0 10-2 0v4.586l-.293-.293z" /><path d="M3 5a2 2 0 012-2h1a1 1 0 010 2H5v7h2l1 2h4l1-2h2V5h-1a1 1 0 110-2h1a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" /></svg>,
                title: "Voice Recognition Updated",
                description: "Voice recognition module has been updated with improved accuracy",
                time: "2 hours ago",
                iconBg: "bg-purple-400"
              }
            ].map((item) => (
              <div key={item.id} className="flex items-start">
                <div className={`${item.iconBg} p-2 rounded-full mr-4`}>
                  {item.icon}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between">
                    <h4 className="font-medium text-ajeh-light">{item.title}</h4>
                    <span className="text-xs text-ajeh-light opacity-60">{item.time}</span>
                  </div>
                  <p className="text-sm opacity-70">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Voice control prompt */}
      <motion.div 
        className="mt-8 text-center text-sm text-ajeh-light opacity-70"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        Try saying "Ajeh, show me the latest activity" or "Ajeh, open settings"
      </motion.div>

      {/* Floating holographic indicator - subtle animation */}
      <motion.div
        className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-ajeh-primary bg-opacity-20 border border-ajeh-primary flex items-center justify-center"
        animate={{
          scale: [1, 1.05, 1],
          boxShadow: [
            '0 0 10px rgba(0, 170, 255, 0.5)',
            '0 0 20px rgba(0, 170, 255, 0.7)',
            '0 0 10px rgba(0, 170, 255, 0.5)'
          ]
        }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <motion.div
          className="w-4 h-4 rounded-full bg-ajeh-primary"
          animate={{
            opacity: [0.7, 1, 0.7]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>

      {/* Module details modal */}
      {selectedModule && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="hologram-panel max-w-2xl w-full"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            {/* Modal content would go here */}
            <div className="p-6">
              <h3 className="text-2xl font-orbitron text-ajeh-primary mb-4">{selectedModule.title}</h3>
              <button
                className="absolute top-4 right-4 text-ajeh-light hover:text-ajeh-accent"
                onClick={() => setSelectedModule(null)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              {/* Modal body content */}
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default Dashboard;