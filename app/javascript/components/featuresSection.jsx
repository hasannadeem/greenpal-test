import React from 'react';
import FeaturesGrid from './featuresGrid';

export default function FeaturesSection({ 
  className = '',
  ...props 
}) {
  return (
    <section className={`py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 ${className}`} {...props}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 drop-shadow-lg">
            Why Choose Our Platform?
          </h2>
          <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto drop-shadow-md">
            We make finding reliable lawn care professionals simple, fast, and affordable.
          </p>
        </div>
        <FeaturesGrid />
      </div>
    </section>
  );
}