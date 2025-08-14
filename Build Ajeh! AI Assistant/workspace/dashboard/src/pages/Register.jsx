import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { register } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simple validation
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    try {
      const result = await register(name, email, password);
      if (result.success) {
        navigate('/dashboard');
      } else {
        setError(result.error || 'Registration failed. Please try again.');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error('Registration error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center hologram-grid p-4">
      {/* Background effects */}
      <div className="fixed inset-0 bg-hologram-radial opacity-30"></div>
      <div className="fixed bottom-0 left-0 right-0 h-64 bg-hologram-linear"></div>
      
      <motion.div
        className="hologram-card max-w-md w-full p-8 relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-block">
            <motion.div 
              className="w-16 h-16 mx-auto relative mb-4"
              whileHover={{ scale: 1.05 }}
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
              
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-orbitron text-3xl font-bold text-ajeh-primary">A!</span>
              </div>
            </motion.div>
          </Link>
          
          <h1 className="hologram-title text-3xl mb-2">Create Account</h1>
          <p className="text-ajeh-light opacity-70">Join the holographic revolution</p>
        </div>

        {error && (
          <motion.div
            className="mb-6 p-4 bg-red-500 bg-opacity-20 border border-red-500 rounded-md text-red-300 text-sm"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="name" className="block text-ajeh-light mb-2 text-sm">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="hologram-input w-full"
              required
              placeholder="John Doe"
              disabled={isLoading}
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-ajeh-light mb-2 text-sm">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="hologram-input w-full"
              required
              placeholder="your@email.com"
              disabled={isLoading}
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-ajeh-light mb-2 text-sm">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="hologram-input w-full"
              required
              placeholder="********"
              disabled={isLoading}
              minLength={6}
            />
          </div>

          <div>
            <label htmlFor="confirm-password" className="block text-ajeh-light mb-2 text-sm">
              Confirm Password
            </label>
            <input
              id="confirm-password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="hologram-input w-full"
              required
              placeholder="********"
              disabled={isLoading}
              minLength={6}
            />
          </div>

          <button
            type="submit"
            className={`hologram-button w-full ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-t-transparent border-ajeh-light rounded-full animate-spin mr-2"></div>
                Processing...
              </div>
            ) : (
              'Create Account'
            )}
          </button>

          <p className="text-xs text-center opacity-70 mt-4">
            By creating an account, you agree to our 
            <Link to="/terms" className="text-ajeh-primary hover:text-ajeh-accent mx-1">Terms of Service</Link>
            and 
            <Link to="/privacy" className="text-ajeh-primary hover:text-ajeh-accent ml-1">Privacy Policy</Link>
          </p>
        </form>

        <div className="mt-6 text-center">
          <p className="text-ajeh-light opacity-70 text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-ajeh-primary hover:text-ajeh-accent">
              Sign in
            </Link>
          </p>
        </div>
        
        <motion.div 
          className="absolute -bottom-4 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-ajeh-primary to-transparent"
          animate={{ 
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </motion.div>
    </div>
  );
};

export default Register;