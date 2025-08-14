import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center hologram-grid p-6">
      {/* Background effects */}
      <div className="fixed inset-0 bg-hologram-radial opacity-30"></div>
      
      <motion.div 
        className="hologram-panel p-10 max-w-lg w-full text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-6">
          <motion.div 
            className="w-24 h-24 mx-auto relative"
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
              className="absolute inset-0 border-2 border-red-500 rounded-full"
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
            
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-orbitron text-6xl font-bold text-red-500">404</span>
            </div>
          </motion.div>
        </div>
        
        <h1 className="text-3xl font-bold font-orbitron text-ajeh-primary mb-4">System Malfunction</h1>
        
        <p className="mb-8 text-lg">
          The holographic projection you're looking for does not exist in this dimension.
        </p>
        
        <div className="flex justify-center space-x-4">
          <Link 
            to="/" 
            className="hologram-button"
          >
            Return to Base
          </Link>
          
          <Link 
            to="/dashboard" 
            className="hologram-button bg-transparent"
          >
            Go to Dashboard
          </Link>
        </div>
        
        <motion.div 
          className="mt-10 text-ajeh-light opacity-50"
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <div className="font-mono text-sm">
            <div>Error_Code: DIMENSION_MISMATCH</div>
            <div>Coordinates_Not_Found</div>
          </div>
        </motion.div>
      </motion.div>
      
      {/* Floating elements */}
      {Array.from({ length: 10 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-red-500 opacity-30"
          style={{
            left: `${Math.random() * 90 + 5}%`,
            top: `${Math.random() * 80 + 10}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: Math.random() * 5 + 3,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
};

export default NotFound;