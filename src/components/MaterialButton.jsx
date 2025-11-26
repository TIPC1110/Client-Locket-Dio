import React from 'react';

const MaterialButton = ({ 
  children, 
  variant = 'filled', 
  size = 'medium', 
  onClick, 
  disabled = false,
  className = '',
  ...props 
}) => {
  // Define button styles based on Material Design 3 specifications
  const getButtonStyles = () => {
    const baseStyles = "inline-flex items-center justify-center rounded-full font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 capitalize";
    
    // Size variants
    const sizeStyles = {
      small: "text-sm px-4 py-2 min-h-[32px] h-[32px]",
      medium: "text-sm px-6 py-3 min-h-[40px] h-[40px]",
      large: "text-base px-8 py-4 min-h-[48px] h-[48px]"
    };
    
    // Variant styles
    let variantStyles = '';
    if (variant === 'filled') {
      variantStyles = `bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] 
        hover:bg-[var(--md-sys-color-primary-container)] hover:text-[var(--md-sys-color-on-primary-container)]
        active:bg-[var(--md-sys-color-primary-container)] active:scale-[0.98]
        focus:ring-[var(--md-sys-color-primary)] ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`;
    } else if (variant === 'tonal') {
      variantStyles = `bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] 
        hover:bg-[var(--md-sys-color-secondary)] hover:text-[var(--md-sys-color-on-secondary)]
        active:bg-[var(--md-sys-color-secondary)] active:scale-[0.98]
        focus:ring-[var(--md-sys-color-secondary-container)] ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`;
    } else if (variant === 'outlined') {
      variantStyles = `bg-transparent border border-[var(--md-sys-color-outline)] text-[var(--md-sys-color-primary)] 
        hover:bg-[var(--md-sys-color-primary)] hover:text-[var(--md-sys-color-on-primary)] hover:bg-opacity-10
        active:scale-[0.98]
        focus:ring-[var(--md-sys-color-primary)] ${disabled ? 'opacity-50 cursor-not-allowed border-opacity-50' : ''}`;
    } else if (variant === 'text') {
      variantStyles = `bg-transparent text-[var(--md-sys-color-primary)] 
        hover:bg-[var(--md-sys-color-primary)] hover:text-[var(--md-sys-color-on-primary)] hover:bg-opacity-10
        active:scale-[0.98]
        focus:ring-[var(--md-sys-color-primary)] ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`;
    }
    
    return `${baseStyles} ${sizeStyles[size]} ${variantStyles} ${className}`;
  };

  return (
    <button
      className={getButtonStyles()}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default MaterialButton;