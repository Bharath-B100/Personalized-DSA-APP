import React from 'react';

/**
 * Button maps to the themed `.btn` / `.btn-{variant}` classes defined in index.css.
 * Variants: primary | secondary | ghost | outline | success | danger
 * Sizes (via `size`): sm | lg | xl
 */
export const Button = ({ children, variant = 'primary', size, className = '', ...props }) => {
  const sizeClass = size ? `btn-${size}` : '';
  return (
    <button
      className={`btn btn-${variant} ${sizeClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
};
