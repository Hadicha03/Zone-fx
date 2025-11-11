import React from 'react';

export function Badge({ 
  children, 
  variant = 'default',
  className = '',
  ...props 
}) {
  const baseClasses = 'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium';
  
  const variants = {
    default: 'bg-gray-800 text-gray-300',
    success: 'bg-green-600 text-black',
    outline: 'border border-gray-700 text-gray-300',
  };
  
  const classes = `${baseClasses} ${variants[variant]} ${className}`.trim();
  
  return (
    <span className={classes} {...props}>
      {children}
    </span>
  );
}

