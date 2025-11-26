import React from 'react';

const MaterialCard = ({ 
  children, 
  elevation = 'md3-md', 
  corner = 'md',
  className = '',
  ...props 
}) => {
  const cardClasses = `bg-[var(--md-sys-color-surface)] rounded-${corner} shadow-${elevation} ${className}`;
  
  return (
    <div className={cardClasses} {...props}>
      {children}
    </div>
  );
};

export default MaterialCard;