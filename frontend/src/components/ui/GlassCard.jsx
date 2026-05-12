import React from 'react';
import { motion } from 'framer-motion';

const GlassCard = ({ children, className = '', dark = false, ...props }) => {
  const baseClass = dark ? 'glass-dark' : 'glass';
  
  return (
    <motion.div 
      className={`${baseClass} p-6 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
