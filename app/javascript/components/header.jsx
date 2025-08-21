import React from 'react';
import Logo from './logo';
import Button from './button';

export default function Header({ 
  onButtonClick,
  buttonText = 'See Prices',
  buttonVariant = 'primary',
  className = '',
  ...props 
}) {
  return (
    <header 
      className={`w-full px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8 mt-[26px] mb-[26px] ${className}`}
      {...props}
    >
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo - Left side */}
        <div className="flex-shrink-0">
          <Logo 
            width={120} 
            height="auto"
            className="h-8 w-auto sm:h-10 lg:h-12 mt-2.5"
          />
        </div>
        
        {/* Button - Right side */}
        <div className="flex items-center flex-shrink-0">
          <Button
            onClick={onButtonClick}
            variant={buttonVariant}
            size="small"
            className="text-sm px-4 py-2 sm:text-base sm:px-6 sm:py-3 lg:px-8 lg:py-3"
          >
            {buttonText}
          </Button>
        </div>
      </div>
    </header>
  );
}