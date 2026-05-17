import React from 'react';
import { motion } from 'framer-motion';

export const GlassPanel = ({ 
  children, 
  elevated = false, 
  className = '', 
  onClick,
  animate = true 
}) => {
  const baseClass = elevated ? 'glass-panel-elevated' : 'glass-panel';
  
  const Component = animate ? motion.div : 'div';
  const animationProps = animate ? {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.3 }
  } : {};

  return (
    <Component
      className={`${baseClass} rounded-2xl ${className}`}
      {...animationProps}
      onClick={onClick}
      whileHover={onClick ? { scale: 0.98 } : undefined}
    >
      {children}
    </Component>
  );
};