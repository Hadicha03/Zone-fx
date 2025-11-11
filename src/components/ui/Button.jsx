import React from 'react';

export function Button({ 
  children, 
  variant = 'default', 
  size = 'default',
  className = '',
  ...props 
}) {
  const baseClasses = 'inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
  
  const variants = {
    default: 'bg-green-600 hover:bg-green-700 text-black',
    outline: 'border border-green-600 text-green-500 hover:bg-green-950',
    ghost: 'text-gray-400 hover:text-white hover:bg-gray-800',
  };
  
  const sizes = {
    default: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
    sm: 'px-3 py-1.5 text-xs',
  };
  
  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`.trim();
  
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

