// app/javascript/components/circImage.jsx
import React from 'react';

export default function CircImage({ 
  src = '/pfg.png', // placeholder image
  alt = 'Circular image',
  size = 'large', // small, medium, large
  className = '',
  ...props 
}) {
  const sizeClasses = {
    small: 'w-24 h-24',
    medium: 'w-32 h-32',
    large: 'w-48 h-48'
  };

  return (
    <div className={`${sizeClasses[size]} rounded-full overflow-hidden mx-auto ${className}`} {...props}>
      <img 
        src={src} 
        alt={alt}
        className="w-full h-full object-cover"
      />
    </div>
  );
}