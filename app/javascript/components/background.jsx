import React from 'react';

export default function Background({ 
  imageUrl = '/bg.webp', // Updated to use bg.webp as default
  children,
  className = '',
  overlay = true,
  overlayOpacity = 0.3,
  ...props 
}) {
  return (
    <div 
      className={`relative py-4 w-full overflow-hidden ${className}`}
      {...props}
    >
      {/* Background Image with Blur Gradient */}
      <div className="absolute inset-0">
        {/* Main background image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${imageUrl})`,
          }}
        />
        
        {/* Blur gradient overlay - more blur at top, less at bottom */}
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0"
            style={{
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 30%, rgba(0,0,0,0.4) 70%, rgba(0,0,0,0.1) 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 30%, rgba(0,0,0,0.4) 70%, rgba(0,0,0,0.1) 100%)'
            }}
          />
        </div>
        
        {/* Optional color overlay for better text readability */}
        {overlay && (
          <div 
            className="absolute inset-0 bg-black"
            style={{ opacity: overlayOpacity }}
          />
        )}
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
