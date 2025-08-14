import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Mock speech recognition since browser API might not be available in all environments
const createMockSpeechRecognition = () => {
  const eventListeners = {};
  let isActive = false;
  
  return {
    start: () => {
      isActive = true;
      if (eventListeners.start) {
        eventListeners.start.forEach(cb => cb());
      }
    },
    stop: () => {
      isActive = false;
      if (eventListeners.end) {
        eventListeners.end.forEach(cb => cb());
      }
    },
    abort: () => {
      isActive = false;
      if (eventListeners.end) {
        eventListeners.end.forEach(cb => cb());
      }
    },
    addEventListener: (event, callback) => {
      if (!eventListeners[event]) {
        eventListeners[event] = [];
      }
      eventListeners[event].push(callback);
    },
    removeEventListener: (event, callback) => {
      if (eventListeners[event]) {
        eventListeners[event] = eventListeners[event].filter(cb => cb !== callback);
      }
    },
    isActive: () => isActive
  };
};

// Use browser's SpeechRecognition if available, otherwise use mock
const SpeechRecognition = window.SpeechRecognition || 
                          window.webkitSpeechRecognition || 
                          createMockSpeechRecognition;

const VoiceControl = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [feedback, setFeedback] = useState('');
  const [showMicUI, setShowMicUI] = useState(false);
  const recognition = useRef(null);
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  
  // Initialize speech recognition
  useEffect(() => {
    if (!isAuthenticated) return;
    
    try {
      recognition.current = new SpeechRecognition();
      if (recognition.current) {
        recognition.current.continuous = false;
        recognition.current.interimResults = false;
        recognition.current.lang = 'en-US';
        
        recognition.current.addEventListener('result', handleResult);
        recognition.current.addEventListener('end', handleEnd);
        recognition.current.addEventListener('error', handleError);
      }
    } catch (error) {
      console.error('Speech recognition not supported:', error);
    }
    
    return () => {
      if (recognition.current) {
        recognition.current.removeEventListener('result', handleResult);
        recognition.current.removeEventListener('end', handleEnd);
        recognition.current.removeEventListener('error', handleError);
        
        if (isListening) {
          try {
            recognition.current.stop();
          } catch (err) {
            console.error('Error stopping recognition:', err);
          }
        }
      }
    };
  }, [isAuthenticated]);
  
  // Handle speech recognition result
  const handleResult = (event) => {
    const result = event.results[0][0].transcript.toLowerCase();
    setTranscript(result);
    
    // Process commands
    processCommand(result);
  };
  
  // Handle speech recognition end
  const handleEnd = () => {
    setIsListening(false);
  };
  
  // Handle speech recognition error
  const handleError = (event) => {
    console.error('Speech recognition error:', event.error);
    setIsListening(false);
    setFeedback(`Error: ${event.error}`);
    
    setTimeout(() => {
      setFeedback('');
    }, 3000);
  };
  
  // Process voice commands
  const processCommand = (command) => {
    // Simple command matching
    if (command.includes('go to dashboard') || command.includes('show dashboard')) {
      setFeedback('Navigating to dashboard...');
      navigate('/dashboard');
    }
    else if (command.includes('go to profile') || command.includes('show profile')) {
      setFeedback('Opening your profile...');
      navigate('/profile');
    }
    else if (command.includes('go to settings') || command.includes('show settings')) {
      setFeedback('Opening settings...');
      navigate('/settings');
    }
    else if (command.includes('log out') || command.includes('sign out')) {
      setFeedback('Logging you out...');
      setTimeout(() => {
        logout();
        navigate('/');
      }, 1000);
    }
    else if (command.includes('what time')) {
      const now = new Date();
      setFeedback(`Current time is ${now.toLocaleTimeString()}`);
    }
    else if (command.includes('what day')) {
      const now = new Date();
      setFeedback(`Today is ${now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`);
    }
    else if (command.includes('help') || command.includes('what can you do')) {
      setFeedback('I can navigate to dashboard, profile, settings, or log you out.');
    }
    else {
      setFeedback(`Command not recognized: "${command}"`);
    }
    
    // Clear feedback after a delay
    setTimeout(() => {
      setFeedback('');
    }, 3000);
  };
  
  // Toggle listening state
  const toggleListening = () => {
    if (!recognition.current) return;
    
    if (isListening) {
      recognition.current.stop();
      setIsListening(false);
    } else {
      setTranscript('');
      setFeedback('Listening...');
      try {
        recognition.current.start();
        setIsListening(true);
      } catch (err) {
        console.error('Error starting speech recognition:', err);
        setFeedback('Failed to start listening. Try again.');
      }
    }
  };
  
  // Handle keyboard shortcut (Ctrl+Space)
  useEffect(() => {
    if (!isAuthenticated) return;
    
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.code === 'Space') {
        e.preventDefault();
        toggleListening();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isAuthenticated, isListening]);
  
  // Don't render if not authenticated
  if (!isAuthenticated) return null;
  
  return (
    <>
      {/* Floating microphone button */}
      <motion.button
        className={`fixed bottom-6 right-6 w-12 h-12 rounded-full flex items-center justify-center z-50 ${
          isListening 
            ? 'bg-ajeh-accent text-ajeh-dark shadow-hologram-strong' 
            : 'bg-hologram-400 text-ajeh-light shadow-hologram'
        }`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => {
          toggleListening();
          setShowMicUI(true);
        }}
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          className="h-6 w-6" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" 
          />
        </svg>
        
        {isListening && (
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-ajeh-accent"
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [1, 0, 1]
            }}
            transition={{ 
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        )}
      </motion.button>
      
      {/* Voice UI Modal */}
      <AnimatePresence>
        {showMicUI && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center z-40 bg-black bg-opacity-50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              if (isListening) {
                recognition.current?.stop();
              }
              setShowMicUI(false);
            }}
          >
            <motion.div
              className="hologram-panel p-6 rounded-lg max-w-md w-full mx-4"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center mb-4">
                <h3 className="hologram-title text-xl">Voice Assistant</h3>
                <p className="text-sm text-ajeh-light opacity-70">
                  {isListening ? 'Listening...' : 'Press the mic to speak'}
                </p>
              </div>
              
              <div className="flex justify-center mb-6">
                <motion.div 
                  className={`w-20 h-20 rounded-full flex items-center justify-center border-2 ${
                    isListening ? 'border-ajeh-accent' : 'border-ajeh-primary'
                  }`}
                  animate={isListening ? {
                    scale: [1, 1.05, 1],
                    borderColor: ['rgba(0, 255, 200, 0.7)', 'rgba(0, 255, 200, 1)', 'rgba(0, 255, 200, 0.7)']
                  } : {}}
                  transition={{ 
                    duration: 1.5, 
                    repeat: Infinity,
                    ease: "easeInOut" 
                  }}
                  onClick={toggleListening}
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className={`h-10 w-10 ${isListening ? 'text-ajeh-accent' : 'text-ajeh-primary'}`}
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" 
                    />
                  </svg>
                  
                  {isListening && (
                    <div className="absolute inset-0">
                      {[...Array(3)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute inset-0 rounded-full border border-ajeh-accent"
                          initial={{ scale: 1, opacity: 0.8 }}
                          animate={{ scale: 2, opacity: 0 }}
                          transition={{
                            duration: 2,
                            delay: i * 0.6,
                            repeat: Infinity,
                            ease: "easeOut"
                          }}
                        />
                      ))}
                    </div>
                  )}
                </motion.div>
              </div>
              
              {transcript && (
                <div className="mb-4 p-3 bg-hologram-200 rounded-lg">
                  <p className="text-center text-ajeh-light">"{transcript}"</p>
                </div>
              )}
              
              {feedback && (
                <motion.div 
                  className="mb-4 p-3 bg-hologram-300 rounded-lg"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-center text-ajeh-accent">{feedback}</p>
                </motion.div>
              )}
              
              <div className="text-center text-sm text-ajeh-light opacity-70 mt-6">
                <p>Try saying: "Go to dashboard" or "Show settings"</p>
                <p className="mt-1">Press <kbd className="px-2 py-1 bg-hologram-400 rounded">Ctrl+Space</kbd> for quick access</p>
              </div>
              
              <button
                className="hologram-button w-full mt-4"
                onClick={() => {
                  if (isListening) {
                    recognition.current?.stop();
                  }
                  setShowMicUI(false);
                }}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default VoiceControl;