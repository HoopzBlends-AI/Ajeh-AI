import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Typed from 'typed.js';

const Welcome = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const typedElementRef = useRef(null);
  const typedInstanceRef = useRef(null);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLoaded && typedElementRef.current) {
      // Initialize Typed.js
      typedInstanceRef.current = new Typed(typedElementRef.current, {
        strings: [
          'Your AI Assistant',
          'Voice-Controlled Interface',
          'Secure Authentication',
          'Holographic Experience'
        ],
        typeSpeed: 70,
        backSpeed: 50,
        backDelay: 1500,
        startDelay: 500,
        loop: true
      });

      return () => {
        // Destroy Typed instance on unmounting to prevent memory leaks
        if (typedInstanceRef.current) {
          typedInstanceRef.current.destroy();
        }
      };
    }
  }, [isLoaded]);

  if (!isLoaded) {
    return (
      <div className="fixed inset-0 bg-ajeh-dark flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-ajeh-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col hologram-grid">
      {/* Background effects */}
      <div className="fixed inset-0 bg-hologram-radial opacity-30"></div>
      <div className="fixed bottom-0 left-0 right-0 h-64 bg-hologram-linear"></div>
      
      <div className="fixed top-0 right-0 p-6 z-10">
        <div className="flex space-x-4">
          <Link 
            to="/login" 
            className="hologram-button"
          >
            Login
          </Link>
          <Link 
            to="/register" 
            className="hologram-button"
          >
            Register
          </Link>
        </div>
      </div>
      
      <main className="flex-1 flex flex-col items-center justify-center p-8 relative z-10">
        <motion.div
          className="text-center max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Logo animation */}
          <motion.div 
            className="relative w-32 h-32 mx-auto mb-8"
            animate={{ 
              rotate: [0, 5, 0, -5, 0],
            }}
            transition={{ 
              duration: 6, 
              repeat: Infinity,
              ease: "easeInOut" 
            }}
          >
            <motion.div 
              className="absolute inset-0 border-2 border-ajeh-primary rounded-full"
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.7, 1, 0.7] 
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity,
                ease: "easeInOut" 
              }}
            />
            
            <motion.div 
              className="absolute inset-2 border border-ajeh-accent rounded-full opacity-70"
              animate={{ 
                scale: [1.1, 1, 1.1],
                rotate: 360 
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity,
                ease: "linear" 
              }}
            />
            
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-orbitron text-6xl font-bold text-ajeh-primary">A!</span>
            </div>
          </motion.div>
          
          <h1 className="text-6xl font-bold font-orbitron text-ajeh-primary mb-4">Ajeh!</h1>
          
          <h2 className="text-2xl mb-6 h-8">
            <span className="font-orbitron text-ajeh-accent" ref={typedElementRef}></span>
          </h2>
          
          <p className="mb-8 text-lg max-w-lg mx-auto">
            Experience the future of AI assistance with holographic interface, voice control, and secure cloud synchronization.
          </p>
          
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 justify-center">
            <Link 
              to="/register" 
              className="hologram-button text-lg py-3 px-8 flex items-center justify-center glowing-element"
            >
              Get Started
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </Link>
            
            <Link 
              to="/login" 
              className="hologram-button text-lg py-3 px-8 bg-opacity-30"
            >
              Login to Continue
            </Link>
          </div>
        </motion.div>
      </main>
      
      <footer className="relative z-10 p-6 text-center text-ajeh-light opacity-70">
        <p>© 2025 Ajeh! - The Future of AI Assistance</p>
      </footer>
      
      {/* Floating elements */}
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={i}
          className="hidden md:block absolute w-3 h-3 rounded-full bg-ajeh-primary opacity-30"
          style={{
            left: `${Math.random() * 90 + 5}%`,
            top: `${Math.random() * 80 + 10}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
};

export default Welcome;