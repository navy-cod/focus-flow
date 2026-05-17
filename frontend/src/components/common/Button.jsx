import React from 'react';
import { motion } from 'framer-motion';

export const Button = ({ 
  variant = 'primary', 
  children, 
  className = '', 
  onClick,
  disabled = false,
  size = 'md',
  ...props 
}) => {
  const variantClasses = {
    primary: 'bg-primary text-background hover:bg-opacity-90',
    secondary: 'bg-surface border border-primary/20 text-primary hover:border-primary/40',
    ghost: 'text-primary hover:bg-primary/10',
    danger: 'bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30',
  };
  
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg',
  };
  
  return (
    <motion.button
      className={`rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </motion.button>
  );
};