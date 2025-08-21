import React from 'react';

export default function HeroTitle({ 
  title = "Professional Lawn Care Services in Columbus",
  subtitle = "Fast, Easy, & Free Quotes",
  className = '',
  ...props 
}) {
  return (
    <div className={`text-center mb-8 sm:mb-12 lg:mb-16 ${className}`} {...props}>
      <h1 className="text-[40px] font-semibold text-white mb-4 sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl leading-tight drop-shadow-lg scale-y-90">
        {title}
      </h1>
      <p className="text-[22px] text-white/90 sm:text-lg md:text-xl lg:text-2xl max-w-2xl mx-auto drop-shadow-md leading-relaxed">
        {subtitle}
      </p>
    </div>
  );
}