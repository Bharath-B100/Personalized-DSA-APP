import React from 'react';

export const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = 'px-4 py-2 rounded-lg font-medium transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2';
  
  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/30',
    secondary: 'bg-slate-700 hover:bg-slate-600 text-white',
    outline: 'border-2 border-slate-600 hover:border-slate-500 text-slate-200 bg-transparent',
    ghost: 'hover:bg-slate-800 text-slate-300'
  };

  // We are using raw CSS styles mixed with utility classes from our own CSS (since we aren't using Tailwind, we'll map these to our variables)
  // Actually, since I didn't install Tailwind, I will use pure inline/module CSS or write them in index.css.
  
  return (
    <button 
      className={`btn btn-${variant} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
