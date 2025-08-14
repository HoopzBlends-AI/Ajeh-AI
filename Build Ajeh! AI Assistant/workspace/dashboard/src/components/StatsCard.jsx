import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

const StatsCard = ({ title, value, change, icon, iconColor, trend }) => {
  return (
    <motion.div 
      className="hologram-panel"
      whileHover={{ 
        scale: 1.02,
        boxShadow: '0 0 15px rgba(0, 170, 255, 0.4)'
      }}
      transition={{ duration: 0.2 }}
    >
      <div className="p-4">
        <div className="flex justify-between items-center mb-3">
          <p className="text-sm opacity-70">{title}</p>
          <div className={`p-2 rounded-full ${iconColor || 'text-ajeh-primary'} bg-opacity-20`}>
            {icon}
          </div>
        </div>
        
        <div className="flex flex-col">
          <span className="text-2xl font-bold text-ajeh-light mb-1">{value}</span>
          
          <div className="flex items-center">
            {trend === 'up' ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12 13a1 1 0 100 2h5a1 1 0 001-1v-5a1 1 0 10-2 0v2.586l-4.293-4.293a1 1 0 00-1.414 0L8 9.586l-4.293-4.293a1 1 0 00-1.414 1.414l5 5a1 1 0 001.414 0L11 9.414 14.586 13H12z" clipRule="evenodd" />
              </svg>
            )}
            
            <span className={`ml-1 text-sm ${trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
              {change}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

StatsCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  change: PropTypes.string.isRequired,
  icon: PropTypes.node.isRequired,
  iconColor: PropTypes.string,
  trend: PropTypes.oneOf(['up', 'down']).isRequired
};

export default StatsCard;