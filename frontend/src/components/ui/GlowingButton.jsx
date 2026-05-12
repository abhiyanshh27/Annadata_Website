import React from 'react';
import { motion } from 'framer-motion';

const GlowingButton = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  onClick, 
  type = 'button',
  ...props 
}) => {
  const variants = {
    primary: 'bg-primary text-white neon-glow-primary hover:bg-orange-400',
    secondary: 'bg-secondary text-white neon-glow-secondary hover:bg-cyan-400',
    outline: 'border border-primary text-primary hover:bg-primary/10',
    outlineSecondary: 'border border-secondary text-secondary hover:bg-secondary/10',
  };

  return (
    <motion.button
      type={type}
      className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${variants[variant]} ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default GlowingButton;
